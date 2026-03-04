const mongoose = require('mongoose');

const interventionSchema = new mongoose.Schema({
    machine: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine', required: true },
    technician: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    manager: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    description: { type: String, required: true },
    missionType: {
        type: String,
        enum: ['Diagnostic', 'Reparation'],
        default: 'Diagnostic'
    },
    status: {
        type: String,
        enum: ['Pending', 'Assigned', 'In Progress', 'Completed'],
        default: 'Pending'
    },
    repairStatus: {
        type: String,
        enum: ['Reparable', 'Non-reparable', 'Waiting'],
        default: 'Waiting'
    },
    estimatedTime: { type: Number }, // Estimated time in minutes
    actualDuration: { type: Number }, // Actual duration in minutes
    diagnostics: { type: String },
    startDate: { type: Date },
    endDate: { type: Date }
});

module.exports = mongoose.model('Intervention', interventionSchema);
