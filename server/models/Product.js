const pool = require('../config/database');

class Product {
  static async findAll(options = {}) {
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (options.category) {
      query += ' AND category = ?';
      params.push(options.category);
    }

    if (options.search) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      const searchTerm = `%${options.search}%`;
      params.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY created_at DESC';

    if (options.limit) {
      query += ' LIMIT ?';
      params.push(options.limit);
    }

    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM products WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async create(productData) {
    const { name, description, price, cost, image_url, category, stock } = productData;
    const [result] = await pool.execute(
      'INSERT INTO products (name, description, price, cost, image_url, category, stock) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, description, price, cost ?? null, image_url, category, stock]
    );
    return this.findById(result.insertId);
  }

  static async update(id, productData) {
    const { name, description, price, cost, image_url, category, stock } = productData;
    await pool.execute(
      'UPDATE products SET name = ?, description = ?, price = ?, cost = ?, image_url = ?, category = ?, stock = ? WHERE id = ?',
      [name, description, price, cost ?? null, image_url, category, stock, id]
    );
    return this.findById(id);
  }

  static async delete(id) {
    await pool.execute('DELETE FROM products WHERE id = ?', [id]);
    return true;
  }
}

module.exports = Product;

