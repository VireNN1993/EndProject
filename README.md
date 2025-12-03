# 🛍️ ProductHub - Full-Stack E-Commerce Platform

<div align="center">

![MERN Stack](https://img.shields.io/badge/MERN-Stack-00D4AA?style=for-the-badge&logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**A modern, full-featured e-commerce platform built with the MERN stack**

[Features](#-features) • [Installation](#-installation) • [Running](#-running-the-application) • [Tech Stack](#-technology-stack)

</div>

---

## 📖 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [Project Structure](#-project-structure)
- [Security Features](#-security-features)
- [Responsive Design](#-responsive-design)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## 🎯 About

ProductHub is a comprehensive e-commerce platform that demonstrates modern web development practices using the MERN (MongoDB, Express.js, React, Node.js) stack. The application provides a complete shopping experience with user authentication, product management, shopping cart, order processing, reviews system, and an advanced admin dashboard.

### Key Highlights

- ✅ **Fully Responsive Design** - Seamless experience across all devices (mobile, tablet, desktop)
- ✅ **Dark Mode Support** - Modern UI with theme switching
- ✅ **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- ✅ **Role-Based Access Control** - Admin and user roles with proper authorization
- ✅ **Advanced Search & Filtering** - Powerful product discovery
- ✅ **Real-Time Analytics** - Comprehensive dashboard for administrators
- ✅ **Secure Authentication** - JWT-based auth with password hashing
- ✅ **Product Reviews & Ratings** - Community-driven product feedback
- ✅ **Wishlist System** - Save favorite products for later
- ✅ **Order Management** - Complete order lifecycle management

---

## ✨ Features

### 👤 User Features

- **Authentication System**
  - User registration with validation
  - Secure login with JWT tokens
  - Password reset functionality
  - Profile management

- **Product Browsing**
  - Advanced search with filters
  - Category-based filtering
  - Price range filtering
  - Rating-based sorting
  - Grid and list view modes
  - Pagination support

- **Shopping Experience**
  - Shopping cart with persistent storage
  - Wishlist functionality
  - Product recommendations
  - Detailed product pages with reviews
  - Stock availability indicators

- **Order Management**
  - Secure checkout process
  - Order history tracking
  - Order status updates
  - Receipt generation

### 👨‍💼 Admin Features

- **Product Management**
  - Create, read, update, delete products
  - Image upload with multiple images support
  - Stock management
  - Category organization

- **Analytics Dashboard**
  - Revenue statistics
  - Order analytics
  - Product performance metrics
  - User activity insights
  - Sales charts and graphs

- **Order Management**
  - View all orders
  - Update order status
  - Filter orders by status
  - Order details view

- **User Management**
  - View all registered users
  - User role management

### 🎨 UI/UX Features

- Modern, clean interface with Tailwind CSS
- Dark mode support with smooth transitions
- Toast notifications
- Smooth animations and transitions
- Loading states
- Comprehensive error handling
- Fully responsive design (mobile-first)
- Accessible components

---

## 🛠️ Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI Framework |
| React Router DOM | 6.20.1 | Routing |
| Tailwind CSS | 3.4.0 | Utility-first CSS framework |
| Axios | 1.6.2 | HTTP Client |
| React Icons | 4.12.0 | Icon Library |
| Context API | Built-in | State Management |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | Latest LTS | Runtime |
| Express.js | 4.18.2 | Web Framework |
| MongoDB | Latest | Database |
| Mongoose | 8.0.3 | ODM |
| JWT | 9.0.2 | Authentication |
| bcryptjs | 2.4.3 | Password Hashing |
| Multer | 1.4.5 | File Upload |
| Morgan | 1.10.0 | HTTP Logging |
| Express Rate Limit | 7.1.5 | Security |
| Joi | 17.11.0 | Validation |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - Or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)
- **npm** or **yarn** package manager
- **Git** for version control

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd EndProject
```

### Step 2: Install Server Dependencies

```bash
cd server
npm install
```

### Step 3: Install Client Dependencies

```bash
cd ../client
npm install
```

---

## ⚙️ Configuration

### Server Environment Variables

Create a `.env` file in the `server` directory (see `server/.env.example` for reference):

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/producthub

# Security - IMPORTANT: Change this to a strong random string!
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long_please_change_this_in_production
```

**⚠️ Important:** 
- Replace `JWT_SECRET` with a strong, random string (minimum 32 characters)
- For production, use environment variables or a secure secret management service
- Never commit `.env` files to version control

### Client Environment Variables (Optional)

Create a `.env` file in the `client` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🏃 Running the Application

### 1. Start MongoDB

**Option A: Local MongoDB**
```bash
# Windows
net start MongoDB

# macOS/Linux
mongod
```

**Option B: MongoDB Atlas**
- Use the connection string from MongoDB Atlas in your `.env` file

### 2. Start the Backend Server

```bash
cd server
npm run dev
```

The server will start on `http://localhost:5000`

You should see:
```
✅ MongoDB connected successfully
✅ Database: producthub
✅ Server running on port 5000
✅ Environment: development
✅ Health check: http://localhost:5000/api/health
```

### 3. Start the Frontend Client

Open a new terminal window:

```bash
cd client
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

### 4. Verify Installation

1. Open `http://localhost:5000/api/health` - Should return server status
2. Open `http://localhost:3000` - Should see the application homepage
3. Register a new user - First user automatically becomes admin

---

## 📁 Project Structure

```
EndProject/
│
├── client/                    # React Frontend
│   ├── public/               # Static files
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── Toast.js
│   │   │   ├── Pagination.js
│   │   │   ├── Reviews.js
│   │   │   └── ...
│   │   ├── pages/           # Page components
│   │   │   ├── Home.js
│   │   │   ├── Products.js
│   │   │   ├── ProductDetails.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── AdminPanel.js
│   │   │   └── ...
│   │   ├── context/         # React Context
│   │   │   ├── AuthContext.js
│   │   │   ├── CartContext.js
│   │   │   ├── ThemeContext.js
│   │   │   └── ToastContext.js
│   │   ├── hooks/           # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   ├── useCart.js
│   │   │   ├── useTheme.js
│   │   │   └── useToast.js
│   │   ├── services/        # API services
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css        # Tailwind CSS
│   ├── tailwind.config.js   # Tailwind configuration
│   ├── postcss.config.js    # PostCSS configuration
│   └── package.json
│
├── server/                   # Node.js Backend
│   ├── controllers/         # Route controllers
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── reviewController.js
│   │   ├── wishlistController.js
│   │   ├── analyticsController.js
│   │   └── passwordResetController.js
│   ├── middleware/          # Custom middleware
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── models/             # Mongoose models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Review.js
│   │   ├── Wishlist.js
│   │   └── PasswordReset.js
│   ├── routes/             # API routes
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── wishlistRoutes.js
│   │   ├── analyticsRoutes.js
│   │   └── passwordResetRoutes.js
│   ├── utils/              # Utility functions
│   │   └── generateToken.js
│   ├── static/             # Static files
│   │   └── uploads/        # Uploaded images
│   ├── index.js            # Server entry point
│   └── package.json
│
├── .gitignore
├── README.md
├── FEATURES_ADDED.md
└── COMPLETE_FEATURES_LIST.md
```

---

## 🔒 Security Features

- ✅ **Password Hashing** - bcrypt with salt rounds
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Rate Limiting** - Protection against brute force attacks
- ✅ **Input Validation** - Server-side validation for all inputs
- ✅ **XSS Protection** - Sanitized user inputs
- ✅ **CORS Configuration** - Controlled cross-origin requests
- ✅ **SQL Injection Protection** - MongoDB query sanitization
- ✅ **Protected Routes** - Client and server-side route protection
- ✅ **Role-Based Access Control** - Admin and user role separation
- ✅ **Secure File Upload** - File type and size validation
- ✅ **Environment Variables** - Sensitive data protection

---

## 📱 Responsive Design

The application is fully responsive and optimized for all screen sizes:

- **Mobile**: 320px - 640px (xs, sm breakpoints)
- **Tablet**: 640px - 1024px (md, lg breakpoints)
- **Desktop**: 1024px+ (xl, 2xl breakpoints)

### Responsive Features

- Mobile-first approach with Tailwind CSS
- Flexible grid layouts that adapt to screen size
- Touch-friendly buttons and interactive elements
- Optimized images and assets
- Mobile navigation menu
- Responsive tables and data displays
- Adaptive typography

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env` file
- Verify MongoDB port (default: 27017)

### Port Already in Use
- Change `PORT` in server `.env` file
- Update client `REACT_APP_API_URL` if needed

### JWT Secret Error
- Ensure `JWT_SECRET` is set in `.env` file
- Use a strong, random string (minimum 32 characters)

### Module Not Found Errors
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Image Upload Issues
- Ensure `server/static/uploads` directory exists
- Check file size (max 5MB)
- Verify file type (images only)

### Tailwind CSS Not Working
- Make sure you ran `npm install` in the client directory
- Check that `tailwind.config.js` and `postcss.config.js` exist
- Verify `index.css` includes Tailwind directives
- Restart the development server

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

**Natan Blochin**

- GitHub: [@VireNN1993](https://github.com/VireNN1993)
- LinkedIn: [Your LinkedIn Profile](https://www.linkedin.com/in/yourprofile) <!-- Update with your LinkedIn URL -->

---

## 👨‍💻 Development

### Code Quality
- Clean, readable code structure
- Proper error handling
- Input validation
- Responsive design
- Accessibility considerations

### Future Enhancements
- Email notifications
- Payment integration
- Advanced analytics
- Multi-language support
- Progressive Web App (PWA) features

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

## 📧 Support

For support, email support@producthub.com or open an issue in the repository.

---

<div align="center">

**Built with ❤️ by Natan Blochin using MERN Stack + Tailwind CSS**

⭐ Star this repo if you find it helpful!

**© 2025 Natan Blochin. All rights reserved.**

</div>
