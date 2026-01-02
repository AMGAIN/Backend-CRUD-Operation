const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    Uname :{
        type: String,
        required: true,
        unique: false
    },
    email:{
        type: String,
        required: true
    },
    password:{
        type: String,
        required: true
    }
    // role:{
    //     type: String,
    //     enum: ["admin","customer"],
    //     default: "Customer"
    // }
},
{timestamps:true}
);

module.exports = mongoose.model("user",userSchema);