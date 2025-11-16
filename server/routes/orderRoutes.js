const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const orderController = require('../controllers/orderController');
const { auth, adminAuth } = require('../middleware/auth');

router.post(
  '/',
  auth,
  [
    body('shippingAddress').trim().notEmpty().withMessage('Shipping address is required')
  ],
  orderController.createOrder
);

router.get('/', auth, orderController.getOrders);

router.get('/stats', auth, adminAuth, orderController.getDashboardStats);

router.get('/:id', auth, orderController.getOrderById);

router.put(
  '/:id/status',
  auth,
  adminAuth,
  [
    body('status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
      .withMessage('Invalid status')
  ],
  orderController.updateOrderStatus
);

module.exports = router;
