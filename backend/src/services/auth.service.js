const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Donor } = require('../database/models');

async function registerUser({ name, email, phone, password, role, donorProfile }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw Object.assign(new Error('Email already in use'), { status: 400 });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, phone, password: hashed, role });
  if (role === 'DONOR' && donorProfile) {
    await Donor.create({ ...donorProfile, userId: user.id });
  }
  return user;
}

async function authenticate({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  return { user, token };
}

module.exports = { registerUser, authenticate };


