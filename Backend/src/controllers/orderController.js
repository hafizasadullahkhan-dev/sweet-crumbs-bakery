const Order = require('../models/Order');

// @desc    Place a new order
// @route   POST /api/orders
exports.createOrder = async (req, res, next) => {
    try {
        // Humne yahan 'address' bhi add kar diya hai
        const { customerName, phone, address, items, totalAmount } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: 'No order items' });
        }

        const order = await Order.create({
            customerName,
            phone,
            address, // <--- Yeh missing tha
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
        // .populate('items.productId') se product ki details bhi sath aayengi
        const orders = await Order.find().populate('items.productId', 'name price').sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (error) {
        next(error);
    }
};