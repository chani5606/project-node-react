const mongoose=require("mongoose")
const Product = require("./Product")

const basketSchema= new mongoose.Schema({
userId:{
    type:mongoose.Schema.ObjectId,
    ref:"User",
    rquired:true
 },
productId:{
     type:mongoose.Schema.ObjectId,
     ref:"Product",
    required:true
},
countProduct:{
type:Number,
required:true,
default:1,
min:1
}
},{timestamps:true})

module.exports=mongoose.model("Basket",basketSchema)