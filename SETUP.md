# Quick Start Guide

## Prerequisites Installation

Make sure you have Node.js, MySQL, and npm installed.

## Step-by-Step Setup

### 1. Install Frontend Dependencies
```bash
npm install
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 3. Set Up MySQL Database

1. Start MySQL server
2. Run the schema:
```bash
mysql -u root -p < server/database/schema.sql
```

Or manually:
```bash
mysql -u root -p
source server/database/schema.sql
```

### 4. Configure Environment Variables

Create `server/.env` file:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

**Important**: Update `DB_PASSWORD` and `JWT_SECRET` with your actual values!

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm start
```

### 6. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Create Admin Account

After registering an account, update it to admin in MySQL:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your_email@example.com';
```

## Troubleshooting

- **Database connection error**: Check MySQL is running and credentials in `.env`
- **Port already in use**: Change ports in `.env` and proxy settings
- **CORS errors**: Verify `FRONTEND_URL` in backend `.env` matches frontend URL

