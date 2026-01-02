const category = require('../models/Category');

//add Category
async function addCategory(req, res) {
    try {
        const newCategory = await category.create({
            Cname: req.body.Cname,
            isActive: true
        })
        res.status(202).json(newCategory);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

//read all Category
async function readCategory(req, res) {
    try {
        const categories = await category.find({ isActive: true });
        res.status(200).json(categories);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}
//read 1 category
async function readACategory(req, res) {
    try {
        const cat = await category.findById(req.params.id);
        if (!cat) {
            res.status(404).json({ message: "Category not found" });
        }
        res.status(202).json(cat);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}
//update category
async function updateCategory(req, res) {
    try {
        const updatedCategory = await category.findByIdAndUpdate(
            req.body.name,
            { Cname: "Household" },
            { new: true }
        )
        if (!updateCategory) {
            res.status(404).json({ message: "Category not found" });
        }
        res.status(201).json(updatedCategory);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}
//delete Category
async function deleteCategory(req, res) {
    try {
        const deletedCategory = await category.findByIdAndDelete(
            req.params.id,
            { isActive: true },
            { new: true }
        );
        if (!deletedCategory) {
            res.status(404).json({ message: "Category not found" });
        }
        res.json({ message: "deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

module.exports = { addCategory, readCategory, readACategory, updateCategory, deleteCategory };