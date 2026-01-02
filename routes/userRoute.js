const express = require('express');
const router = express.Router();

const {register} = require('../controllers/userController');

router.post("/",register);
router.get("/",(req,res)=>{
    res.send("Auth Route is working");
})

module.exports = router;