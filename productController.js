const Product = require("../models/Product");

exports.addProduct = async(req,res)=>{
    try{

        const newProduct = new Product(req.body);

        await newProduct.save();

        res.status(201).json({
            message:"Product Added",
            product:newProduct
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

exports.getProducts = async(req,res)=>{
    try{

        const products = await Product.find();

        res.status(200).json(products);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};