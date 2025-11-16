const { validationResult } = require('express-validator');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const User = require('../models/User');
const pool = require('../config/database');

exports.createOrder = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { shippingAddress, deliveryFee } = req.body;
    const userId = req.user.id;

    // Get cart items
    const cartItems = await Cart.getCart(userId);
    
    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Check stock availability
    for (const item of cartItems) {
      if (item.quantity > item.stock) {
        return res.status(400).json({ 
          message: `Insufficient stock for ${item.name}. Available: ${item.stock}` 
        });
      }
    }

    // Calculate total
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + (item.price * item.quantity), 
      0
    );

    // Create order
    const order = await Order.create(userId, {
      totalAmount,
      deliveryFee: Number(deliveryFee || 0),
      shippingAddress,
      cartItems
    });

    // Clear cart
    await Cart.clearCart(userId);

    // Get order items for response
    const orderItems = await Order.getOrderItems(order.id);

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        ...order,
        items: orderItems
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.getOrders = async (req, res) => {
  try {
    // If admin, get all orders; otherwise get user's orders
    if (req.user.role === 'admin') {
      const orders = await Order.findAll();
      res.json(orders);
    } else {
      const orders = await Order.findByUserId(req.user.id);
      res.json(orders);
    }
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order belongs to user (unless admin)
    if (order.user_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const orderItems = await Order.getOrderItems(req.params.id);

    res.json({
      ...order,
      items: orderItems
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await Order.updateStatus(req.params.id, status);
    res.json({
      message: 'Order status updated',
      order
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers] = await pool.execute('SELECT COUNT(*) as count FROM users');
    const [totalProducts] = await pool.execute('SELECT COUNT(*) as count FROM products');
    const [totalOrders] = await pool.execute('SELECT COUNT(*) as count FROM orders');
    const [totalRevenue] = await pool.execute(
      'SELECT COALESCE(SUM(total_amount + delivery_fee), 0) as total FROM orders WHERE status != "cancelled"'
    );
    const [pendingOrders] = await pool.execute(
      'SELECT COUNT(*) as count FROM orders WHERE status = "pending"'
    );
    const [lowStockProducts] = await pool.execute('SELECT COUNT(*) as count FROM products WHERE stock < 10');

    // Profit calculation: (sum of order item revenue) - (sum of item cost) + delivery fees
    const [profitRows] = await pool.execute(`
      SELECT
        COALESCE(SUM(oi.quantity * oi.price), 0)
        - COALESCE(SUM(oi.quantity * p.cost), 0)
        + (SELECT COALESCE(SUM(delivery_fee), 0) FROM orders WHERE status != 'cancelled') AS profit
      FROM order_items oi
      JOIN products p ON oi.product_id = p.id
      JOIN orders o ON oi.order_id = o.id
      WHERE o.status != 'cancelled'`);
    const totalProfit = Number(profitRows?.[0]?.profit || 0);

    res.json({
      totalUsers: totalUsers[0].count,
      totalProducts: totalProducts[0].count,
      totalOrders: totalOrders[0].count,
      totalRevenue: parseFloat(totalRevenue[0].total || 0),
      totalProfit,
      pendingOrders: pendingOrders[0].count,
      lowStockProducts: lowStockProducts[0].count
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

