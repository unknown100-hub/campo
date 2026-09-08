const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  projectName: { type: String, required: true, trim: true, maxlength: 160 },
  role: { type: String, enum: ['member', 'owner'], default: 'member' },
}, { timestamps: true });

membershipSchema.index({ user: 1, projectName: 1 }, { unique: true });
module.exports = mongoose.model('Membership', membershipSchema);
