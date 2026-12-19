const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Create a signed token that stores the user's id
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// Only send safe fields to the client (never the password)
const formatUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
});

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      throw new Error('Name, email and password are required');
    }
    // typeof checks block objects like { "$ne": "" } (NoSQL injection)
    if ([name, email, password].some((v) => typeof v !== 'string')) {
      res.status(400);
      throw new Error('Name, email and password must be text');
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      res.status(409);
      throw new Error('Email is already registered');
    }

    // Password is hashed by the pre('save') hook in the User model
    const user = await User.create({ name, email, password });

    res.status(201).json({ user: formatUser(user), token: generateToken(user._id) });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      res.status(400);
      throw new Error('Email and password are required');
    }

    // password has select:false, so we must request it explicitly
    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');

    // Same message for "no such user" and "wrong password" so attackers
    // can't discover which emails are registered
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    res.status(200).json({ user: formatUser(user), token: generateToken(user._id) });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me  (protected)
const getMe = async (req, res) => {
  // req.user was attached by the protect middleware
  res.status(200).json({ user: formatUser(req.user) });
};

module.exports = { register, login, getMe };