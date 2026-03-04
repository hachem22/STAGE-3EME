const express = require('express');
const router = express.Router();
const Intervention = require('../models/Intervention');
const { auth, authorize } = require('../middleware/auth');

// @route   GET api/interventions
// @desc    Get all interventions
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'Technician') {
            query.technician = req.user.id;
        }
        const interventions = await Intervention.find(query)
            .populate('machine')
            .populate('technician', 'name')
            .populate('manager', 'name');
        res.json(interventions);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   POST api/interventions
// @desc    Assign an intervention
// @access  Private (Manager/Admin)
router.post('/', [auth, authorize(['Admin', 'Manager'])], async (req, res) => {
    const { machine, technician, description } = req.body;

    try {
        const newIntervention = new Intervention({
            machine,
            technician,
            manager: req.user.id,
            description,
            status: 'Assigned'
        });

        await newIntervention.save();
        res.json(newIntervention);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error Simon');
    }
});

// @route   PUT api/interventions/:id
// @desc    Update intervention status (Technician or Manager)
// @access  Private
router.put('/:id', auth, async (req, res) => {
    const { status, diagnostics } = req.body;

    try {
        let intervention = await Intervention.findById(req.params.id);
        if (!intervention) return res.status(404).json({ msg: 'Intervention not found' });

        // Check if technician is assigned to this
        if (req.user.role === 'Technician' && intervention.technician.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        if (status) intervention.status = status;
        if (diagnostics) intervention.diagnostics = diagnostics;
        if (req.body.repairStatus) intervention.repairStatus = req.body.repairStatus;

        if (status === 'In Progress' && !intervention.startDate) {
            intervention.startDate = Date.now();
        }

        if (status === 'Completed' && intervention.startDate) {
            intervention.endDate = Date.now();
            // Calculate duration in minutes
            const durationMs = intervention.endDate - intervention.startDate;
            intervention.actualDuration = Math.round(durationMs / 60000);
        }

        await intervention.save();
        res.json(intervention);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// @route   GET api/interventions/technician-hours
// @desc    Get total work hours for all technicians
// @access  Private (Manager)
router.get('/technician-hours', [auth, authorize(['Manager'])], async (req, res) => {
    try {
        const stats = await Intervention.aggregate([
            { $match: { status: 'Completed', actualDuration: { $exists: true } } },
            {
                $group: {
                    _id: '$technician',
                    totalMinutes: { $sum: '$actualDuration' },
                    count: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'technicianInfo'
                }
            },
            { $unwind: '$technicianInfo' },
            {
                $project: {
                    _id: 1,
                    totalMinutes: 1,
                    missionCount: '$count',
                    name: '$technicianInfo.name',
                    email: '$technicianInfo.email'
                }
            }
        ]);
        res.json(stats);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
