const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
    itemName: { type: String, required: true, unique: true },
    quantity: { type: Number, default: 0 },
    minimumThreshold: { type: Number, default: 5 }
});

module.exports = mongoose.model('Stock', stockSchema);
