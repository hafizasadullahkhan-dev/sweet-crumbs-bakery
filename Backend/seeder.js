const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./src/models/Product');
const connectDB = require('./src/config/db');

dotenv.config();

// Professional Bakery Data with Exact Quantities & Weights based on Price
const products = [
    {
        name: "Chocolate Fudge Cake",
        description: "Rich and moist chocolate cake topped with smooth fudge icing.",
        price: 25.00,
        category: "Cakes",
        image: "cake.jpg",
        unit: "1 kg (2.2 lbs) Whole Cake",
        isAvailable: true
    },
    {
        name: "Classic Brownie",
        description: "Fudgy, chewy brownie made with premium dark chocolate.",
        price: 5.50,
        category: "Brownies",
        image: "brownie.jpg",
        unit: "1 Large Piece (150g)",
        isAvailable: true
    },
    {
        name: "Red Velvet Cupcake",
        description: "Soft red velvet cake with a swirl of cream cheese frosting.",
        price: 4.00,
        category: "Pastries",
        image: "cupcake.jpg",
        unit: "1 Piece",
        isAvailable: true
    },
    {
        name: "Chocolate Chip Cookies",
        description: "Crispy edges, soft center, loaded with premium chocolate chips.",
        price: 6.00,
        category: "Cookies",
        image: "cookies.jpg",
        unit: "Pack of 10 Cookies", 
        isAvailable: true
    },
    {
        name: "Mango Delight Cake",
        description: "Fresh and fluffy mango sponge cake layered with sweet mango cream.",
        price: 22.00,
        category: "Cakes",
        image: "mango.jpg",
        unit: "1 kg (2.2 lbs) Whole Cake",
        isAvailable: true
    },
    {
        name: "Vanilla Cupcake",
        description: "Classic moist vanilla cupcake topped with creamy buttercream frosting.",
        price: 3.50,
        category: "Pastries",
        image: "vanilla.jpg",
        unit: "1 Piece",
        isAvailable: true
    },
    {
        name: "Red Velvet Cake",
        description: "A beautiful slice of classic red velvet cake with rich cream cheese frosting.",
        price: 8.00,
        category: "Cakes",
        image: "redvelvet.jpg",
        unit: "1 Large Slice (200g)",
        isAvailable: true
    },
    {
        name: "Glazed Donut",
        description: "Soft and fluffy ring donut dipped in a sweet, shiny sugar glaze.",
        price: 2.50,
        category: "Pastries",
        image: "donut.jpg",
        unit: "1 Piece",
        isAvailable: true
    }
];

const importData = async () => {
    try {
        await connectDB(); 
        
        // Purana data delete karein (Taaki duplicate na ho)
        await Product.deleteMany();
        
        // Naya data insert karein
        await Product.insertMany(products);
        
        console.log('✅ All Products Imported with New Quantities Successfully!');
        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

importData();