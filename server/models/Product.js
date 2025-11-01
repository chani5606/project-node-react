const mongoose=require("mongoose")
const productSchema=new mongoose.Schema({
  productName:{
    type:String,
    required:true
  },
  productCategory:{
   type:String,
   enum:["Baby","Girls","Boys","Women","Events","Socks","Birth Package","Hots"],
   default:"Girls"
  },
  productPrice:{
    type:Number,
    required:true,
    min:0
  },
  productDescription:{
    type:String,
    required:true,
    maxLength:1000
  },
  productImage:{
    type:String,
    required:true
  }
},{timestamps:true})

module.exports = mongoose.model("Product",productSchema)