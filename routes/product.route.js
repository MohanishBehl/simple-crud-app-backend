const express = require('express');
const Product = require('../models/product.model.js');
const router = express.Router();
const {getProducts, getProductById, createProduct, updatedProduct, deleteProduct} = require('../controllers/product.controller.js');

//Get all products
router.get('/', getProducts);

//Get product by ID
router.get("/:id", getProductById);

//Create a new product
router.post('/', createProduct);

//Update product by ID
router.put("/:id", updatedProduct);

//Delete product by ID
router.delete("/:id", deleteProduct);



module.exports = router;