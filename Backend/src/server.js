const dotenv = require('dotenv');
dotenv.config(); // .env file load karein

const app = require('./app');
const connectDB = require('./config/db');

// Unhandled Exceptions handle karein
process.on('uncaughtException', (err) => {
    console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    process.exit(1);
});

// Database Connect karein
connectDB();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`🚀 Bakery API running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Unhandled Rejections handle karein
process.on('unhandledRejection', (err) => {
    console.log('UNHANDLED REJECTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    server.close(() => {
        process.exit(1);
    });
});