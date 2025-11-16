const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');
const { body } = require('express-validator');

router.get('/', auth, adminAuth, async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put(
  '/:id/role',
  auth,
  adminAuth,
  [
    body('role').isIn(['customer', 'admin']).withMessage('Invalid role')
  ],
  async (req, res) => {
    try {
      const { role } = req.body;
      const user = await User.updateRole(req.params.id, role);
      res.json({
        message: 'User role updated',
        user
      });
    } catch (error) {
      console.error('Update user role error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;

