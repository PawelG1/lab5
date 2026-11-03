const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const productSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    id: {
        type: Number,
        required: true
    },
    time: {
        type: String,
        default: () => new Date().toISOString()
    }
});

module.exports = mongoose.model('Product', productSchema);
