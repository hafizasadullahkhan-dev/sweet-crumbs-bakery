const express = require('express');
const cors = require('cors'); // Yeh sirf ek baar aayega
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoSanitize = require('@exortek/express-mongo-sanitize');
const xss = require('xss-clean');

// Routes
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Error Handlers
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// 1. BODY PARSER
app.use(express.json({ limit: '10kb' }));

// 2. SECURITY HEADERS
app.use(helmet());
// Express 5 Fix: Make req.query writable for sanitization middleware
app.use((req, res, next) => {
    if (req.query) {
        Object.defineProperty(req, 'query', {
            value: { ...req.query },
            writable: true,
            configurable: true,
            enumerable: true,
        });
    }
    next();
});

app.use(mongoSanitize());
app.use(xss());
// 3. DATA SANITIZATION
app.use(mongoSanitize());
app.use(xss());

// 4. CORS (Temporary Simple Fix for local development)
app.use(cors());

// 5. RATE LIMITING (Uncomment this later for production)
// const limiter = rateLimit({
//     windowMs: 15 * 60 * 1000, 
//     max: 100 
// });
// app.use('/api', limiter); 

// 6. ROUTES
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

// 7. ERROR HANDLING
app.use(notFound);
app.use(errorHandler);

module.exports = app;