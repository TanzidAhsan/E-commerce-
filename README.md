# Production-ready Full-Stack eCommerce Platform

A modern, scalable eCommerce website built with React (frontend), Express.js (backend), and MySQL (database).

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT
- **Product Management**: Browse, search, and filter products
- **Shopping Cart**: Add, update, and remove items
- **Admin Dashboard**: Manage products (CRUD operations)
- **Responsive Design**: Modern UI with Tailwind CSS
- **RESTful API**: Clean backend architecture

## 🛠️ Tech Stack

### Frontend
- React 19
- React Router DOM
- Tailwind CSS
- Context API for state management

### Backend
- Express.js
- MySQL2
- JWT for authentication
- bcryptjs for password hashing
- Express Validator for input validation

## 📁 Project Structure

```
ecommerce/
├── server/                 # Backend
│   ├── config/            # Configuration files
│   ├── controllers/       # Route handlers
│   ├── middleware/        # Custom middleware
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   ├── database/          # Database schema
│   └── server.js          # Entry point
├── src/                   # Frontend
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── context/           # React Context providers
│   ├── services/          # API services
│   └── styles/            # CSS files
└── package.json
```

## 🏃 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

4. **Set up MySQL database**
   ```bash
   mysql -u root -p
   source server/database/schema.sql
   ```

5. **Configure environment variables**
   
   Create `server/.env` file:
   ```env
   PORT=5000
   NODE_ENV=development
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=ecommerce_db
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   ```

6. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```

7. **Start the frontend** (in a new terminal)
   ```bash
   npm start
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Products
- `GET /api/products` - Get all products (with optional query params: category, search, limit)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:productId` - Update cart item quantity (protected)
- `DELETE /api/cart/:productId` - Remove item from cart (protected)
- `DELETE /api/cart` - Clear cart (protected)

## 🧪 Default Admin Account

To create an admin account, you can either:
1. Manually update the database: `UPDATE users SET role = 'admin' WHERE email = 'your_email@example.com';`
2. Or register a new account and update it in the database

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected routes with middleware
- Input validation with express-validator
- SQL injection protection with parameterized queries

## 🎨 UI Features

- Responsive design for mobile and desktop
- Modern Tailwind CSS styling
- Product search and filtering
- Category-based filtering
- Shopping cart with quantity management
- Admin dashboard for product management

## 📦 Building for Production

### Frontend
```bash
npm run build
```

### Backend
The backend runs with Node.js. Make sure to:
- Set `NODE_ENV=production`
- Update JWT_SECRET to a secure random string
- Configure proper database credentials
- Set up proper CORS settings

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

### Database Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database `ecommerce_db` exists

### Port Already in Use
- Change PORT in `server/.env` for backend
- Or change REACT_APP_API_URL in frontend

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that proxy is set correctly in `package.json`

## 📧 Support

For support, email support@example.com or create an issue in the repository.
