const Message = require('../models/message');
const Membership = require('../models/membership');

exports.getRoomMessages = async (req, res, next) => {
  try {
    const roomId = req.params.roomId;
    const isMember = roomId === 'general' || await Membership.exists({ user: req.auth.sub, projectName: roomId });
    if (!isMember) return res.status(403).json({ message: 'You do not have access to this chat room.' });
    const messages = await Message.find({ roomId }).populate('sender', 'name email').sort('createdAt').limit(100);
    return res.json({ messages });
  } catch (error) { return next(error); }
};
