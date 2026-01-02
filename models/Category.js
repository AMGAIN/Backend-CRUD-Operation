const mongoose = require('mongoose');

const categorySchema = mongoose.Schema({
    Cname: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    isActive: {
        type: Boolean,
        default: true
    }
},
    {
        timestamps: true
    });

module.exports = mongoose.model("category", categorySchema);