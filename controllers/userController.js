const express = require('express');
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function register(req,res){
    const {Uname, email, password} = req.body;

    try{
        let user = await User.findOne({ email });
        if(user){
            return res.status(409).json({ msg : "The user already exist"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            Uname,
            email,
            password: hashedPassword
        });
        console.log(`hashed password: ${hashedPassword}`);

        await user.save();

        const token = jwt.sign(
            { id: user._id},
            process.env.JWT_SECRET,
            { expiresIn: "1h"}
        )
        res.json(token);
    }
    catch(err){
        console.error(err.message);
    }
}
module.exports = {register} ;