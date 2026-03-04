const express = require('express');
const router = express.Router();
const Machine = require('../models/Machine');
const { auth, authorize } = require('../middleware/auth');

// @route   GET api/machines
// @desc    Get all machines
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const machines = await Machine.find().populate('addedBy', 'name');
        res.json(machines);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/machines
// @desc    Add a new machine
// @access  Private (Admin or Manager)
router.post('/', [auth, authorize(['Admin', 'Manager'])], async (req, res) => {
    const { model, serialNumber } = req.body;

    try {
        let machine = await Machine.findOne({ serialNumber });
        if (machine) {
            return res.status(400).json({ msg: 'Machine already exists' });
        }

        machine = new Machine({
            model,
            serialNumber,
            addedBy: req.user.id
        });

        await machine.save();
        res.json(machine);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
