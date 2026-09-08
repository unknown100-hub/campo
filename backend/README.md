# Campo backend

Create a `.env` file:

```env
MONGO_URL=mongodb://127.0.0.1:27017/campo
PORT=5000
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace-this-with-a-long-random-secret
```

Run `npm start` after MongoDB is available.

## HTTP API

- `POST /api/auth/register` — `{ name, email, password }`
- `POST /api/auth/login` — `{ email, password }`
- `GET /api/memberships?userId=<id>`
- `POST /api/memberships` — `{ user, projectName, role }`
- `GET /api/messages/:roomId` — returns the latest 100 messages in chronological order

## Socket.IO chat protocol

Connect to `http://localhost:5000` with the access token returned by login, then join the project/conversation room before sending:

```js
const socket = io('http://localhost:5000', { auth: { token } })
socket.emit('chat:join', { roomId: 'project-123' }, console.log)

socket.emit('chat:send', {
  roomId: 'project-123',
  text: 'Hi everyone!',
}, console.log)

socket.on('chat:message', (message) => {
  // message is persisted and includes populated sender { name, email }
})
```

The server derives the sender from the verified token rather than a browser-supplied user ID. `general` is available to all authenticated users; any other room requires a membership whose `projectName` matches the room ID.
