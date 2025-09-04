const { success, failure } = require('../config/response');
const { registerUser, authenticate } = require('../services/auth.service');

async function register(req, res, next) {
  try {
    const { name, email, phone, password, role, donorProfile } = req.body;
    const user = await registerUser({ name, email, phone, password, role, donorProfile });
    return res.status(201).json(success('Registered successfully', { id: user.id, email: user.email, role: user.role }));
  } catch (err) { next(err); }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const { user, token } = await authenticate({ email, password });
    return res.json(success('Login successful', { token, user: { id: user.id, name: user.name, role: user.role } }));
  } catch (err) { next(err); }
}

module.exports = { register, login };


