const mongoose = require('mongoose');

const machineSchema = new mongoose.Schema({
    model: { type: String, required: true },
    serialNumber: { type: String, required: true, unique: true },
    status: {
        type: String,
        enum: ['Operational', 'Repair', 'Down'],
        default: 'Operational'
    },
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    lastMaintenance: { type: Date }
});

module.exports = mongoose.model('Machine', machineSchema);
