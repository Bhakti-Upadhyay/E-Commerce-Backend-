const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// CREATE using GET (for testing in browser)
router.get('/create', async (req, res) => {
    const order = await Order.create({
        product: "Laptop",
        quantity: 2,
        price: 50000
    });

    res.json(order);
});

// READ ALL
router.get('/', async (req, res) => {
    const orders = await Order.find();
    res.json(orders);
});

// READ ONE
router.get('/:id', async (req, res) => {
    const order = await Order.findById(req.params.id);
    res.json(order);
});

// UPDATE using GET (for browser testing)
router.get('/update/:id', async (req, res) => {
    const updated = await Order.findByIdAndUpdate(
        req.params.id,
        {
            product: "Updated Laptop",
            quantity: 1,
            price: 80000
        },
        { new: true }
    );

    res.json(updated);
});

// DELETE using GET (for browser testing)
router.get('/delete/:id', async (req, res) => {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Successfully" });
});

module.exports = router;