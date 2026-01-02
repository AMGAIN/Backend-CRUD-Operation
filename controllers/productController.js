const product = require('../models/Product');
const category = require('../models/Category')

//add Product
async function addProduct(req, res) {
    const categoryDoc = await category.findOne({
        Cname : req.body.category
    })
    if(!categoryDoc){
        return res.status(404).json({
            message: "Category not found"
        })
    }
    try {
        const newProduct = await product.create({
            name: req.body.name,
            description: req.body.description,
            urgency: req.body.urgency,
            category: categoryDoc._id,
            quantity: req.body.quantity,
            isActive: true
        });
        res.status(201).json(newProduct);
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}
//read 1 Product
async function readAProduct(req, res) {
    try {
        const pro = await product.findById(req.params.id);
        if (!pro) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(201).json(pro);
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}
//read all Product
async function readProducts(req, res) {
    try {
        const filter = {};

        //category filter
        if (req.query.category) {
            const categoryDoc = await category.findOne({
                Cname: req.query.category
            })
            if (!categoryDoc) {
                return res.status(404).json({
                    message: "Category not found"
                });
            }
            filter.category = categoryDoc._id;
        }

        //price filter
        if (req.query.minPrice || req.query.maxPrice) {
            filter.price = {};
            if (req.query.minPrice) {
                filter.price.$gte = Number(req.query.minPrice);
            }
            if (req.query.maxPrice) {
                filter.price.$lte = Number(req.query.maxPrice);
            }
        }
        const products = await product.find(filter);
        res.setHeader('Access-Control-Allow-Origin','http://localhost:5173').json(products);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

//update Product
async function updateProduct(req, res) {
    try {
        const updatedProduct = await product.findByIdAndUpdate(
            req.params.id,
            { name: "Shampoo" },
            { new: "true" }
        )
        if (!updatedProduct) {
            res.status(404).json({ message: "Product not found" });
        }
        res.status(201).json({ message: `The is updated` });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}
//delete Product
async function deleteProduct(req, res) {
    try {
        const deletedProduct = await product.findByIdAndDelete(
            req.params.id,
            { isActive: true },
            { new: true }
        );
        if (!deletedProduct) {
            res.status(404).json({ message: "Product Not Found" });
        }
        res.json({ message: "Product Removed" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

async function deleteAllProducts(req,res){
    try{
        const result = await product.deleteMany({});

        res.status(200).json({
            message: "All Products Deleted",
            deletedCount: result.deletedCount
        })

    }catch(err){
        res.status(400).json({message: err.message});
    }
}



module.exports = { addProduct, readAProduct, readProducts, updateProduct, deleteProduct, deleteAllProducts };