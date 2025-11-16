# 📁 Project Folder Structure

Complete folder structure for the eCommerce application:

```
ecommerce/
├── server/                          # Backend Server
│   ├── config/
│   │   └── database.js             # MySQL connection pool configuration
│   ├── controllers/                 # Route handlers (business logic)
│   │   ├── authController.js       # Authentication: register, login, profile
│   │   ├── cartController.js        # Cart: add, update, remove, get cart
│   │   └── productController.js     # Products: CRUD operations
│   ├── database/
│   │   └── schema.sql              # Database schema and sample data
│   ├── middleware/
│   │   └── auth.js                 # JWT authentication & admin middleware
│   ├── models/                      # Database models (data access layer)
│   │   ├── User.js                 # User model & queries
│   │   ├── Product.js              # Product model & queries
│   │   └── Cart.js                 # Cart model & queries
│   ├── routes/                      # API routes
│   │   ├── authRoutes.js           # /api/auth endpoints
│   │   ├── productRoutes.js        # /api/products endpoints
│   │   └── cartRoutes.js           # /api/cart endpoints
│   ├── utils/
│   │   └── jwt.js                  # JWT token generation utility
│   ├── .env.example                # Environment variables template
│   ├── package.json                # Backend dependencies
│   └── server.js                    # Express server entry point
│
├── src/                             # Frontend React Application
│   ├── components/                  # Reusable UI components
│   │   └── Navbar.js               # Navigation bar component
│   ├── context/                     # React Context providers
│   │   ├── AuthContext.js          # Authentication state management
│   │   └── CartContext.js          # Shopping cart state management
│   ├── pages/                       # Page components
│   │   ├── Home.js                 # Product listing page
│   │   ├── ProductDetail.js        # Product detail page
│   │   ├── Cart.js                 # Shopping cart page
│   │   ├── Login.js                # Login page
│   │   ├── Register.js             # Registration page
│   │   └── Admin.js                # Admin dashboard
│   ├── services/                    # API service layer
│   │   └── api.js                  # API client functions
│   ├── styles/                      # CSS files (empty, using Tailwind)
│   ├── utils/                       # Utility functions (empty for now)
│   ├── App.js                       # Main App component with routing
│   ├── index.js                     # React entry point
│   └── index.css                    # Global styles with Tailwind
│
├── public/                           # Static assets
│   ├── index.html                  # HTML template
│   └── ...
│
├── .gitignore                       # Git ignore rules
├── package.json                     # Frontend dependencies
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── README.md                        # Project documentation
└── SETUP.md                         # Quick setup guide
```

## 🔑 Key Files Explained

### Backend
- **server.js**: Main Express server setup, middleware, and route mounting
- **config/database.js**: MySQL connection pool configuration
- **middleware/auth.js**: JWT authentication middleware for protected routes
- **models/**: Database abstraction layer using async/await with mysql2
- **controllers/**: Business logic handlers for each route
- **routes/**: Route definitions with validation middleware

### Frontend
- **App.js**: Main component with React Router setup
- **context/**: Global state management for auth and cart
- **services/api.js**: Centralized API client functions
- **pages/**: Full page components for each route
- **components/**: Reusable UI components

## 🎯 Architecture Patterns

- **Backend**: MVC-like architecture (Models, Controllers, Routes)
- **Frontend**: Component-based with Context API for state
- **Database**: MySQL with parameterized queries for security
- **Authentication**: JWT tokens stored in localStorage
- **Styling**: Tailwind CSS utility-first approach

