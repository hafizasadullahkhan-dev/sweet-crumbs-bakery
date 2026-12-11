const express = require('express');
const cors = require('cors'); 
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

// 1. BODY PARSER (Payload limit for security)
app.use(express.json({ limit: '10kb' }));

// 2. SECURITY HEADERS
app.use(helmet());

// 3. EXPRESS 5 FIX & DATA SANITIZATION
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

// 4. CORS (Production Ready)
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5500',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

// 5. RATE LIMITING (Ab isko on kar diya hai taaki DDoS attack na ho)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again after 15 minutes.'
});
app.use('/api', limiter); 

// 6. ROUTES
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

// 7. ERROR HANDLING
app.use(notFound);
app.use(errorHandler);

module.exports = app;