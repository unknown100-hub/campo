const jwt = require('jsonwebtoken');

function getToken(request) {
  const header = request.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
}

function verifyToken(token) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required.');
  return jwt.verify(token, process.env.JWT_SECRET);
}

function requireAuth(req, res, next) {
  try {
    const token = getToken(req);
    if (!token) return res.status(401).json({ message: 'Authentication is required.' });
    req.auth = verifyToken(token);
    return next();
  } catch (_error) {
    return res.status(401).json({ message: 'Your session is invalid or expired.' });
  }
}

module.exports = { requireAuth, verifyToken };
