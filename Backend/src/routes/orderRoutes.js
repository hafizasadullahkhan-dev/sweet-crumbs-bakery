const express = require('express');
const { createOrder, getAllOrders } = require('../controllers/orderController');

const router = express.Router();

router.route('/')
    .post(createOrder)
    .get(getAllOrders); // Ab GET request se orders milenge

module.exports = router;