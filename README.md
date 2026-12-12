# 🧁 Sweet Crumbs Bakery - Full Stack E-Commerce Platform

A visually stunning, fully responsive, and production-ready bakery e-commerce web application. Built with pure Vanilla JavaScript on the frontend and a secure Node.js/Express backend, this project features dynamic product fetching, a smart cart system, and seamless WhatsApp checkout integration.

## 🌐 Live Links
- 🖥️ **Live Website:** [https://sweet-crumbs-bakery-chi.vercel.app/](https://sweet-crumbs-bakery.vercel.app)
- ⚙️ **Backend API Base URL:** [https://sweet-crumbs-bakery.hostless.app](https://sweet-crumbs-bakery.hostless.app)
- 📦 **Products Endpoint:** [https://sweet-crumbs-bakery.hostless.app/api/menu](https://sweet-crumbs-bakery.hostless.app/api/menu)

## 📸 Project Screenshot
<img width="1905" height="948" alt="Screenshot 2026-12-12 112815" src="https://github.com/user-attachments/assets/93ebe0f6-8555-4d33-aba7-0b676c5527cf" />


## ✨ Key Features

### 🎨 Frontend (Client-Side)
- **Premium UI:** Modern, responsive design with elegant typography and smooth animations.
- **Dynamic Menu:** Fetches real-time bakery products from the backend API.
- **Smart Cart System:** Add/remove items, adjust quantities, and see real-time total calculations.
- **Persistent Storage:** Cart data and customer reviews are saved in `localStorage`.
- **WhatsApp Checkout:** Generates a formatted order summary and redirects the user to WhatsApp for instant confirmation.
- **Fully Responsive:** Custom mobile navigation (hamburger menu) for seamless mobile experience.

### ⚙️ Backend (Server-Side)
- **RESTful API:** Clean architecture with separate controllers, routes, and models.
- **MongoDB Atlas:** Cloud database integration for persistent product and order storage.
- **High Security:**
  - `Helmet` for secure HTTP headers.
  - `express-rate-limit` to prevent DDoS attacks.
  - `express-mongo-sanitize` & `xss-clean` to prevent NoSQL injection and XSS.
- **Order Management:** Securely stores customer details and order history in the database.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Deployment:** Vercel (Frontend) & Hostless Cloud (Backend)

## 📂 Project Architecture
```text
Sweet-Crumbs-Bakery/
├── Backend/            # Node.js/Express API, Models, Controllers
│   ├── src/
│   ├── seeder.js       # Database seeder script
│   └── README.md       # Backend Documentation
└── frontend/           # Vanilla HTML, CSS, JS
    ├── css/
    ├── js/
    ├── images/
    └── README.md       # Frontend Documentation
```

## 🚀 Local Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/hafizasadullahkhan-dev/sweet-crumbs-bakery
cd sweet-crumbs-bakery
```

### 2. Backend Setup (Terminal 1)
```bash
# Navigate to Backend directory
cd Backend

# Install dependencies (Run this only for backend)
npm install

# Create a .env file in the Backend folder and add:
# PORT=5000
# MONGO_URI=your_mongodb_atlas_connection_string
# FRONTEND_URL=https://sweet-crumbs-bakery-chi.vercel.app/

# Seed the database with initial bakery items
node seeder.js

# Start the backend development server
npm run dev
```

### 3. Frontend Setup (Terminal 2)
*(Note: No `npm install` is required for the frontend as it uses Vanilla JS)*

1. Open the `frontend` folder.
2. Open `index.html` using **Live Server** extension in VS Code or any local web server.
3. Ensure that `frontend/js/main.js` is pointing to the correct API URL:
   ```javascript
   const API_URL = 'http://localhost:5000/api/menu';
   ```

---
*Developed with ❤️ by [Hafiz Asadullah Khan](https://github.com/hafizasadullahkhan-dev)*
