const express = require('express');
const router = express.Router();

const {
    addCategory,
    readCategory,
    readACategory,
    updateCategory,
    deleteCategory} = require('../controllers/categoryController');

router.get("/",readCategory);
router.get("/:id",readACategory);
router.post("/",addCategory);
router.put("/",updateCategory);
router.delete("/:id",deleteCategory);

module.exports = router;