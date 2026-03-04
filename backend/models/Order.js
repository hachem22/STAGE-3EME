const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            item: { type: mongoose.Schema.Types.ObjectId, ref: 'Stock' },
            quantity: { type: Number, required: true }
        }
    ],
    status: {
        type: String,
        enum: ['Pending', 'Validated', 'Rejected'],
        default: 'Pending'
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
