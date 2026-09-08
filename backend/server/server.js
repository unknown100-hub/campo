const http = require('http');
const fs = require('fs');
const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Message = require('../models/message');
const Membership = require('../models/membership');
const { verifyToken } = require('../middleware/auth');

// Resolve configuration relative to this backend, not the terminal's current folder.
// The fallback also supports this workspace's protected-env location.
const envPath = path.resolve(__dirname, '../.env');
const protectedEnvPath = path.resolve(__dirname, '../.gitignore/.env');
dotenv.config({ path: fs.existsSync(envPath) ? envPath : protectedEnvPath });
const app = express();
const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', require('../routes/auth'));
app.use('/api/memberships', require('../routes/memberships'));
app.use('/api/messages', require('../routes/messages'));

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === 'ValidationError' || error.name === 'CastError') return res.status(400).json({ message: error.message });
  return res.status(500).json({ message: 'Internal server error.' });
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: allowedOrigin, methods: ['GET', 'POST'] } });

io.use((socket, next) => {
  try {
    const payload = verifyToken(socket.handshake.auth?.token);
    socket.data.userId = payload.sub;
    return next();
  } catch (_error) {
    return next(new Error('Authentication required.'));
  }
});

io.on('connection', (socket) => {
  socket.on('chat:join', async ({ roomId }, acknowledge = () => {}) => {
    try {
      if (typeof roomId !== 'string' || !roomId.trim()) return acknowledge({ ok: false, message: 'A roomId is required.' });
      const normalizedRoomId = roomId.trim();
      const isMember = normalizedRoomId === 'general' || await Membership.exists({ user: socket.data.userId, projectName: normalizedRoomId });
      if (!isMember) return acknowledge({ ok: false, message: 'You do not have access to this chat room.' });
      socket.join(normalizedRoomId);
      return acknowledge({ ok: true });
    } catch (error) {
      console.error('Unable to join chat room:', error);
      return acknowledge({ ok: false, message: 'Unable to join chat room.' });
    }
  });

  socket.on('chat:send', async ({ roomId, text }, acknowledge = () => {}) => {
    try {
      if (!roomId?.trim() || !text?.trim() || !mongoose.isValidObjectId(socket.data.userId)) {
        return acknowledge({ ok: false, message: 'roomId and text are required.' });
      }
      if (!socket.rooms.has(roomId.trim())) return acknowledge({ ok: false, message: 'Join the chat room before sending a message.' });

      const message = await Message.create({ roomId: roomId.trim(), sender: socket.data.userId, text: text.trim() });
      const payload = await message.populate('sender', 'name email');
      io.to(roomId.trim()).emit('chat:message', payload);
      return acknowledge({ ok: true, message: payload });
    } catch (error) {
      console.error('Unable to send chat message:', error);
      return acknowledge({ ok: false, message: 'Unable to send message.' });
    }
  });
});

const port = process.env.PORT || 5000;
if (!process.env.JWT_SECRET) {
  console.error('Unable to start backend: JWT_SECRET is required.');
  process.exitCode = 1;
} else {
  connectDB()
    .then(() => server.listen(port, () => console.log(`Backend server is running on port ${port}`)))
    .catch((error) => {
      console.error('Unable to start backend:', error.message);
      process.exitCode = 1;
    });
}
