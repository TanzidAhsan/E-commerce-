# Troubleshooting Server Errors

## Common Issues and Solutions

### 1. Missing .env File

**Problem**: Server can't find environment variables

**Solution**: Create `server/.env` file with the following content:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ecommerce_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

**To create the file:**
1. Copy `server/env.example` to `server/.env`
2. Update the values (especially `DB_PASSWORD` and `JWT_SECRET`)

### 2. Database Not Created

**Problem**: Database "ecommerce_db" doesn't exist

**Solution**: Run the schema SQL file:

```bash
mysql -u root -p < server/database/schema.sql
```

Or manually:
```bash
mysql -u root -p
source server/database/schema.sql
```

### 3. MySQL Server Not Running

**Problem**: Can't connect to MySQL

**Solution**: 
- Windows: Check Services (services.msc) and ensure MySQL service is running
- Start MySQL service if it's stopped

### 4. Wrong Database Credentials

**Problem**: Database connection fails

**Solution**: Verify your MySQL credentials in `server/.env`:
- `DB_USER`: Usually "root"
- `DB_PASSWORD`: Your MySQL root password (leave empty if no password)

### 5. Check Server Logs

Look at the terminal where you ran `npm run dev` in the server directory. It should show:
- ✅ Database connected successfully (if working)
- ❌ Database connection failed (if not working)

The error message will tell you what's wrong.

## Quick Fix Steps

1. **Create .env file**: Copy `server/env.example` to `server/.env` and update values
2. **Create database**: Run `mysql -u root -p < server/database/schema.sql`
3. **Restart server**: Stop and restart the server with `npm run dev` in the server directory
4. **Check terminal**: Look for error messages in the server terminal

