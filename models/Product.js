const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required: true
    },
    category:{
        type: String,
        ref:"Category",
        required:true
    },
    quantity:{
        type: Number,
        required: true
    },
    urgency:{
        type: String
    },
    isActive:{
        type: Boolean,
        default: true
    }
},
{timestamps: true}
);

module.exports = mongoose.model("product",productSchema);