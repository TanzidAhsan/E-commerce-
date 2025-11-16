const pool = require('../config/database');

class Order {
  static async create(userId, orderData) {
    const { totalAmount, deliveryFee = 0, shippingAddress, cartItems } = orderData;
    
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      // Create order
      const [orderResult] = await connection.execute(
        'INSERT INTO orders (user_id, total_amount, delivery_fee, shipping_address, status) VALUES (?, ?, ?, ?, ?)',
        [userId, totalAmount, deliveryFee, shippingAddress, 'pending']
      );

      const orderId = orderResult.insertId;

      // Create order items
      for (const item of cartItems) {
        await connection.execute(
          'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
          [orderId, item.product_id, item.quantity, item.price]
        );

        // Update product stock
        await connection.execute(
          'UPDATE products SET stock = stock - ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      await connection.commit();

      // Return order with items
      return this.findById(orderId);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static async findById(orderId) {
    const [orders] = await pool.execute(
      `SELECT o.*, 
       GROUP_CONCAT(
         CONCAT(oi.quantity, 'x ', p.name, ' @ $', oi.price) 
         SEPARATOR ', '
       ) as items_summary
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.id = ?
       GROUP BY o.id`,
      [orderId]
    );
    return orders[0];
  }

  static async findByUserId(userId) {
    const [orders] = await pool.execute(
      `SELECT o.*, 
       GROUP_CONCAT(
         CONCAT(oi.quantity, 'x ', p.name) 
         SEPARATOR ', '
       ) as items_summary
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = ?
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [userId]
    );
    return orders;
  }

  static async findAll() {
    const [orders] = await pool.execute(
      `SELECT o.*, u.name as user_name, u.email as user_email,
       GROUP_CONCAT(
         CONCAT(oi.quantity, 'x ', p.name) 
         SEPARATOR ', '
       ) as items_summary
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.id
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       GROUP BY o.id
       ORDER BY o.created_at DESC`
    );
    return orders;
  }

  static async getOrderItems(orderId) {
    const [items] = await pool.execute(
      `SELECT oi.*, p.name, p.image_url
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [orderId]
    );
    return items;
  }

  static async updateStatus(orderId, status) {
    await pool.execute(
      'UPDATE orders SET status = ? WHERE id = ?',
      [status, orderId]
    );
    return this.findById(orderId);
  }
}

module.exports = Order;
