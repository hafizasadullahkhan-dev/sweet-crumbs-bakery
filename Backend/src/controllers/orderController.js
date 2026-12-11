const Order = require('../models/Order');

// @desc    Place a new order
// @route   POST /api/orders
exports.createOrder = async (req, res, next) => {
    try {
        const { customerName, phone, address, items, totalAmount } = req.body;

        // Strict Validation
        if (!customerName || !phone || !address) {
            return res.status(400).json({ success: false, message: 'Please provide name, phone, and address.' });
        }
        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: 'No order items provided.' });
        }

        const order = await Order.create({
            customerName,
            phone,
            address,
            items,
            totalAmount
        });

        res.status(201).json({ 
            success: true, 
            message: 'Order placed successfully!', 
            data: order 
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all orders (For Admin/Owner)
// @route   GET /api/orders
exports.getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.find().populate('items.productId', 'name price').sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (error) {
        next(error);
    }
};