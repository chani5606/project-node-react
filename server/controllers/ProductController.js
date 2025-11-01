const Product=require("../models/Product")

//get
const getAllProducts=async (req,res)=>{
    const product=await Product.find().lean()
    if(!product)
        return res.status(400).json({message:"No product found"})
    res.json(product)
}

//create
const createProduct=async (req,res)=>{
    console.log("BODY RECEIVED:", req.body);
    const{productName,productCategory,productPrice,productDescription,productImage}=req.body
    if(!productName || !productPrice || !productDescription || !productImage)
        return res.status(400).json({message: "please fill the required fields"})
    const product=await Product.create({productName,productCategory,productPrice,productDescription,productImage})
    console.log(",,,"+product)
    if(product)
        return res.status(201).json({message:"New product create"})
    else
    return res.status(400).json({message:"oppps"})
}

//update
const updateProduct=async (req,res)=>{
    const{_id,productName,productCategory,productPrice,productDescription,productImage}=req.body 
    if(!_id || !productName || !productPrice || !productDescription || !productImage)
        return res.status(400).json({message:"please fill the required fields"})
    const product=await Product.findById(_id).exec()
    if(!product)
        return res.status(400).json({message:"Product not found"})
    product.productName=productName
    product.productCategory=productCategory
    product.productPrice=productPrice
    product.productDescription=productDescription
    product.productImage=productImage
    
    const updatedProduct=await product.save()
    res.json(`"${updatedProduct.productName}"updated`)
}

//delete
const deleteProduct=async (req,res)=>{
    const {_id}=req.body
    console.log(_id)
    const product=await Product.findById(_id).exec()
    console.log(product)
    if(!product)
        return res.status(400).json({message:"Product not found"})
    const result=await product.deleteOne()
    const mess=`Product "${result.productName}" Id ${result._id} delete`
    res.json(mess)
}

//getById
const getProductById=async(req,res)=>{
    const{_id}=req.params
    const product=await Product.findById(_id).lean()
    if(!product)
        return res.status(400).json({message:"No product found"})
    res.json(product)
}

module.exports={getAllProducts,createProduct,updateProduct,deleteProduct,getProductById}