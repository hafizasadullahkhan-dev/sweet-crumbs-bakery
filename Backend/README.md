# 🧁 Sweet Crumbs Bakery - Backend API

A production-ready, secure, and highly scalable REST API for a modern bakery e-commerce application. This backend handles dynamic product fetching, order management, and secure database interactions.

## 🌐 Live Links
- 🚀 **Live API Base URL:** [https://sweet-crumbs-bakery.hostless.app](https://sweet-crumbs-bakery.hostless.app)
- 🖥️ **Live Frontend App:** [https://sweet-crumbs-bakery-chi.vercel.app/](https://sweet-crumbs-bakery.vercel.app)
- 📦 **Products Endpoint:** [https://sweet-crumbs-bakery.hostless.app/api/menu](https://sweet-crumbs-bakery.hostless.app/api/menu)

## ✨ Key Features
- **RESTful API:** Clean and well-structured endpoints for menu and orders.
- **MongoDB Integration:** Cloud database (MongoDB Atlas) for persistent data storage.
- **High Security:** 
  - `Helmet` for secure HTTP headers.
  - `express-rate-limit` to prevent DDoS and brute-force attacks.
  - `express-mongo-sanitize` & `xss-clean` to prevent NoSQL injection and XSS attacks.
- **Robust Error Handling:** Centralized error handling with custom 404 and 500 responses.
- **Environment Variables:** Secure configuration management using `dotenv`.
- **Data Seeder:** Built-in script to quickly populate the database with initial products.

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Security:** Helmet, CORS, Rate Limit, Mongo Sanitize, XSS Clean
- **Deployment:** Hostless Cloud

## 📂 Project Structure
```text
Backend/
├── src/
│   ├── config/          # Database connection
│   ├── controllers/     # Business logic (menu, orders)
│   ├── middleware/      # Error handling & Sanitization
│   ├── models/          # Mongoose Schemas (Product, Order)
│   ├── routes/          # Express API routes
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── seeder.js            # Script to seed initial data
├── .env                 # Environment variables (Ignored in Git)
├── package.json
└── README.md
```

## 🚀 Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hafizasadullahkhan-dev/sweet-crumbs-bakery
   cd sweet-crumbs-bakery/Backend
   ```

2. **Install dependencies:**
   *(Note: Run this command only in the Backend folder)*
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root of the `Backend` folder and add:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=your_mongodb_atlas_connection_string
   FRONTEND_URL=https://sweet-crumbs-bakery-chi.vercel.app/
   ```

4. **Seed Database & Run Server:**
   ```bash
   # Insert initial bakery items into the database
   node seeder.js

   # Start development server
   npm run dev
   ```

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/menu` | Fetch all available bakery products |
| `POST` | `/api/orders` | Create a new customer order |
| `GET` | `/api/orders` | Fetch all orders (Admin/Owner view) |

---
*Developed with ❤️ by [Hafiz Asadullah Khan](https://github.com/hafizasadullahkhan-dev)*