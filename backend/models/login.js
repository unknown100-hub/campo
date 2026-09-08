const mongoose = require('mongoose');
const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);

const UserSchema = new mongoose.Schema({
    name: { type: String, trim: true, maxlength: 80 },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password:{
        type: String,
        required: true,
        select: false
    }
}, { timestamps: true });

UserSchema.pre('save', async function hashPassword() {
    if (!this.isModified('password')) return;
    const salt = crypto.randomBytes(16).toString('hex');
    const derivedKey = await scrypt(this.password, salt, 64);
    this.password = `${salt}:${derivedKey.toString('hex')}`;
});

UserSchema.methods.comparePassword = async function comparePassword(candidatePassword) {
    const [salt, storedHash] = this.password.split(':');
    if (!salt || !storedHash) return false;
    const derivedKey = await scrypt(candidatePassword, salt, 64);
    const storedKey = Buffer.from(storedHash, 'hex');
    return storedKey.length === derivedKey.length && crypto.timingSafeEqual(storedKey, derivedKey);
};

module.exports = mongoose.model('User', UserSchema);
