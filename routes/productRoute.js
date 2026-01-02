const express = require('express');
const router = express.Router();

const {
    addProduct,
    readAProduct,
    readProducts,
    updateProduct,
    deleteProduct,
    deleteAllProducts
    } = require("../controllers/productController");

router.get("/",readProducts);
router.get("/:id",readAProduct);
router.post("/",addProduct);
router.put("/:id",updateProduct);
router.delete("/:id",deleteProduct);
router.delete("/",deleteAllProducts);


module.exports = router;