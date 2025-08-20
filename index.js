// import express from 'express'
const express = require('express')
const mongoose = require('mongoose');
const Product = require('./models/product.model.js')
const productRoute = require('./routes/product.route.js');
const app = express()

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/products',productRoute);
app.use('/api/products/:id', productRoute);
app.use('/api/products', productRoute);



mongoose.connect("mongodb+srv://mohanishbehl824:mahadev824@cluster0.zhegvdl.mongodb.net/Node-API?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("Connected to database");
    app.listen(3000, () => {
    console.log('Server is running on port 3000')
});
})
.catch(()=>{
    console.log("Connected Failed");
})





