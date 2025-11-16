const mysql = require('mysql2/promise');
require('dotenv').config();

// Validate required environment variables
if (!process.env.DB_NAME) {
  console.warn('⚠️  Warning: DB_NAME not set in environment variables');
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ecommerce_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test database connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Database connected successfully');
    connection.release();
  })
  .catch(error => {
    console.error('❌ Database connection failed:', error.message);
    console.error('💡 Make sure:');
    console.error('   1. MySQL server is running');
    console.error('   2. Database "ecommerce_db" exists (run: mysql -u root -p < server/database/schema.sql)');
    console.error('   3. DB credentials in server/.env are correct');
  });

module.exports = pool;

