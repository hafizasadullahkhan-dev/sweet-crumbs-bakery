# 🎨 Sweet Crumbs Bakery - Frontend UI

A visually stunning, fully responsive, and modern web application for an artisan bakery. Built with pure Vanilla JavaScript, HTML5, and CSS3, featuring a premium Glassmorphism design.

## 🌐 Live Demo
- 🖥️ **Live Website:** [https://sweet-crumbs-bakery-chi.vercel.app/](https://sweet-crumbs-bakery.vercel.app)
- ⚙️ **Backend API:** [https://sweet-crumbs-bakery.hostless.app](https://sweet-crumbs-bakery.hostless.app)

## ✨ Key Features
- **Premium UI/UX:** Elegant typography (Playfair Display + Poppins) and smooth animations.
- **Fully Responsive:** Seamless experience across mobile (with custom hamburger menu), tablet, and desktop.
- **Dynamic Menu:** Fetches real-time products from the live backend API.
- **Smart Cart System:** 
  - Add/remove items with real-time total calculation.
  - Cart data persists using `localStorage` (survives page refresh).
- **WhatsApp Checkout Integration:** Generates a formatted order summary and redirects to WhatsApp for instant confirmation.
- **Customer Reviews:** Users can leave star-rated reviews which are saved locally.
- **Contact Form:** Direct WhatsApp integration for custom cake inquiries.

## 🛠️ Tech Stack
- **HTML5:** Semantic and accessible structure.
- **CSS3:** Custom variables, Flexbox, CSS Grid, and Glassmorphism effects.
- **Vanilla JavaScript (ES6+):** DOM manipulation, Fetch API, LocalStorage.
- **Icons & Fonts:** FontAwesome & Google Fonts.
- **Deployment:** Vercel

## 📂 Project Structure
```text
frontend/
├── css/
│   └── style.css        # All styling and responsive media queries
├── js/
│   └── main.js          # API calls, cart logic, and UI interactions
├── images/              # Product images (cakes, cookies, etc.)
├── index.html           # Main HTML structure
└── README.md
```

## 🚀 Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hafizasadullahkhan-dev/sweet-crumbs-bakery
   cd sweet-crumbs-bakery/frontend
   ```

2. **No Dependencies Required:**
   *(Note: Since this is built with Vanilla JS, you do NOT need to run `npm install` here).*

3. **Configure API URL:**
   Open `js/main.js` and ensure the API URL points to your backend:
   ```javascript
   const API_URL = 'https://sweet-crumbs-bakery.hostless.app/api/menu';
   const ORDER_URL = 'https://sweet-crumbs-bakery.hostless.app/api/orders';
   ```

4. **Run the App:**
   Simply open `index.html` in your browser, or use an extension like **Live Server** in VS Code for the best experience.

---
*Developed with ❤️ by [Hafiz Asadullah Khan](https://github.com/hafizasadullahkhan-dev)*