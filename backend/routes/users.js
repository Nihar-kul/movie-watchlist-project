const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Watchlist } = require('../models');
const router = express.Router();

const JWT_SECRET = 'movie_watchlist_secret_key_2024'; // Change this in production

// Signup
router.post('/signup', async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: 'All fields required' });
  try {
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ error: 'Email already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash });
    res.json({ message: 'User created', user: { id: user.id, username, email } });
  } catch (err) {
    res.status(500).json({ error: 'Signup failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'All fields required' });
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    if (!user.isActive) return res.status(400).json({ error: 'Account is deactivated' });
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(400).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ 
      userId: user.id, 
      role: user.role 
    }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        username: user.username, 
        email: user.email,
        role: user.role 
      } 
    });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Middleware to check JWT
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token' });
  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.userId;
    req.userRole = payload.role;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Middleware to check admin role
function adminAuth(req, res, next) {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

// Get watchlist
router.get('/watchlist', auth, async (req, res) => {
  const list = await Watchlist.findAll({ where: { userId: req.userId } });
  res.json(list);
});

// Add to watchlist
router.post('/watchlist', auth, async (req, res) => {
  const { movieId, movieData } = req.body;
  if (!movieId || !movieData) return res.status(400).json({ error: 'Missing movie data' });
  const entry = await Watchlist.create({ userId: req.userId, movieId, movieData });
  res.json(entry);
});

// Remove from watchlist
router.delete('/watchlist/:movieId', auth, async (req, res) => {
  const { movieId } = req.params;
  await Watchlist.destroy({ where: { userId: req.userId, movieId } });
  res.json({ message: 'Removed' });
});

// ===== ADMIN ROUTES =====

// Get all users (admin only)
router.get('/admin/users', auth, adminAuth, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'username', 'email', 'role', 'isActive', 'createdAt'],
      order: [['createdAt', 'DESC']]
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get user by ID (admin only)
router.get('/admin/users/:id', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: ['id', 'username', 'email', 'role', 'isActive', 'createdAt']
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Update user role (admin only)
router.put('/admin/users/:id/role', auth, adminAuth, async (req, res) => {
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    user.role = role;
    await user.save();
    res.json({ message: 'Role updated', user: { id: user.id, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update role' });
  }
});

// Deactivate/Activate user (admin only)
router.put('/admin/users/:id/status', auth, adminAuth, async (req, res) => {
  const { isActive } = req.body;
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    user.isActive = isActive;
    await user.save();
    res.json({ message: 'Status updated', user: { id: user.id, isActive: user.isActive } });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// Get all watchlists (admin only)
router.get('/admin/watchlists', auth, adminAuth, async (req, res) => {
  try {
    const watchlists = await Watchlist.findAll({
      include: [{
        model: User,
        attributes: ['id', 'username', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });
    res.json(watchlists);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch watchlists' });
  }
});

// Get system stats (admin only)
router.get('/admin/stats', auth, adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.count();
    const activeUsers = await User.count({ where: { isActive: true } });
    const adminUsers = await User.count({ where: { role: 'admin' } });
    const totalWatchlists = await Watchlist.count();
    
    res.json({
      totalUsers,
      activeUsers,
      adminUsers,
      totalWatchlists,
      averageWatchlistPerUser: totalUsers > 0 ? (totalWatchlists / totalUsers).toFixed(2) : 0
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
