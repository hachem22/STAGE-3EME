const express = require('express');
const router = express.Router();
const Stock = require('../models/Stock');
const { auth, authorize } = require('../middleware/auth');

// @route   GET api/stock
// @desc    Get all stock items
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const items = await Stock.find();
        res.json(items);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/stock
// @desc    Add or update stock (Admin or Manager)
// @access  Private
router.post('/', [auth, authorize(['Admin', 'Manager'])], async (req, res) => {
    const { itemName, quantity, minimumThreshold } = req.body;

    try {
        let item = await Stock.findOne({ itemName });
        if (item) {
            item.quantity += quantity;
            if (minimumThreshold) item.minimumThreshold = minimumThreshold;
        } else {
            item = new Stock({ itemName, quantity, minimumThreshold });
        }

        await item.save();
        res.json(item);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
