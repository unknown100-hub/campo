const Membership = require('../models/membership');

exports.getAllMemberships = async (req, res, next) => {
  try {
    const memberships = await Membership.find({ user: req.auth.sub }).populate('user', 'name email').sort('-createdAt');
    return res.json({ memberships });
  } catch (error) { return next(error); }
};

exports.createMembership = async (req, res, next) => {
  try {
    const { projectName, role } = req.body;
    if (!projectName) return res.status(400).json({ message: 'projectName is required.' });
    const membership = await Membership.create({ user: req.auth.sub, projectName, role });
    return res.status(201).json({ membership });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'User is already a member of this project.' });
    return next(error);
  }
};
