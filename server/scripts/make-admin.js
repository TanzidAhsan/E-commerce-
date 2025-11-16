const mysql = require('mysql2/promise');
require('dotenv').config();

async function makeAdmin() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'ecommerce_db'
    });

    console.log('Connected to database...');

    // Update user to admin
    const [result] = await connection.execute(
      "UPDATE users SET role = 'admin' WHERE email = ?",
      ['admin@gmail.com']
    );

    if (result.affectedRows > 0) {
      console.log('✅ Successfully updated admin@gmail.com to admin role!');
      
      // Verify the update
      const [users] = await connection.execute(
        "SELECT id, name, email, role FROM users WHERE email = ?",
        ['admin@gmail.com']
      );
      
      console.log('\nUpdated user:');
      console.log(users[0]);
    } else {
      console.log('⚠️  No user found with email admin@gmail.com');
    }

    await connection.end();
    console.log('\n✅ Done! Now logout and login again in the app.');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

makeAdmin();

