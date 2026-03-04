const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Stock = require('../models/Stock');
const { auth, authorize } = require('../middleware/auth');

// @route   GET api/orders
// @desc    Get all orders
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'Technician') {
            query.requestedBy = req.user.id;
        }
        const orders = await Order.find(query)
            .populate('requestedBy', 'name')
            .populate('items.item');
        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/orders
// @desc    Request material (Technician or Manager)
// @access  Private
router.post('/', [auth, authorize(['Technician', 'Manager'])], async (req, res) => {
    const { items } = req.body; // items: [{item: id, quantity: n}]

    try {
        if (!items || items.length === 0) {
            return res.status(400).json({ msg: 'At least one item is required.' });
        }
        const newOrder = new Order({
            requestedBy: req.user.id,
            items
        });

        await newOrder.save();
        res.json(newOrder);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   PUT api/orders/:id
// @desc    Validate/Reject order (Manager)
// @access  Private
router.put('/:id', [auth, authorize(['Manager'])], async (req, res) => {
    const { status } = req.body;

    try {
        let order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ msg: 'Order not found' });

        if (status === 'Validated') {
            // Deduct from stock
            for (let orderItem of order.items) {
                let stockItem = await Stock.findById(orderItem.item);
                if (stockItem) {
                    stockItem.quantity -= orderItem.quantity;
                    await stockItem.save();
                }
            }
        }

        order.status = status;
        await order.save();
        res.json(order);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
