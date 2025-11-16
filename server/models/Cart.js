const pool = require('../config/database');

class Cart {
  static async getCart(userId) {
    const [rows] = await pool.execute(
      `SELECT c.*, p.name, p.price, p.cost, p.image_url, p.stock 
       FROM cart c 
       JOIN products p ON c.product_id = p.id 
       WHERE c.user_id = ?`,
      [userId]
    );
    return rows;
  }

  static async addItem(userId, productId, quantity = 1) {
    // Check if item already exists in cart
    const [existing] = await pool.execute(
      'SELECT * FROM cart WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );

    if (existing.length > 0) {
      // Update quantity
      await pool.execute(
        'UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?',
        [quantity, userId, productId]
      );
    } else {
      // Add new item
      await pool.execute(
        'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
        [userId, productId, quantity]
      );
    }

    return this.getCart(userId);
  }

  static async updateItem(userId, productId, quantity) {
    if (quantity <= 0) {
      return this.removeItem(userId, productId);
    }

    await pool.execute(
      'UPDATE cart SET quantity = ? WHERE user_id = ? AND product_id = ?',
      [quantity, userId, productId]
    );

    return this.getCart(userId);
  }

  static async removeItem(userId, productId) {
    await pool.execute(
      'DELETE FROM cart WHERE user_id = ? AND product_id = ?',
      [userId, productId]
    );

    return this.getCart(userId);
  }

  static async clearCart(userId) {
    await pool.execute('DELETE FROM cart WHERE user_id = ?', [userId]);
    return true;
  }
}

module.exports = Cart;

