const Product = require('../models/Product');

// @desc    Get all menu items
// @route   GET /api/menu
exports.getAllProducts = async (req, res, next) => {
    try {
        const products = await Product.find({ isAvailable: true });
        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        next(error); // Error ko global error handler ke paas bhej dein
    }
};

// @desc    Create a new product (Admin only - hum baad mein isko secure karenge)
// @route   POST /api/menu
exports.createProduct = async (req, res, next) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json({ success: true, data: newProduct });
    } catch (error) {
        next(error);
    }
};