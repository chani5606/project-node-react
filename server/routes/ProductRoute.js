const express=require("express")
const router=express.Router()
const productController=require("../controllers/ProductController")
const isManager = require("../middleware/isMeneger")



router.get("/getAllProducts",productController.getAllProducts)
router.get("/getProductById/:_id",productController.getProductById)
router.post("/createProduct",isManager,productController.createProduct)
router.delete("/deleteProduct",isManager,productController.deleteProduct)
router.put("/updateProduct",isManager,productController.updateProduct)

module.exports=router