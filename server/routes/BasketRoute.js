const express = require ("express")
const router = express.Router()
const basketController = require("../controllers/BasketController")
const verifyJWT = require("../middleware/verifyJWT")


router.use(verifyJWT)

router.get("/getBasketById",basketController.getBasketById)
router.post("/createBasket",basketController.createBasket)
router.delete("/deleteBasket",basketController.deleteBasket)


module.exports = router;
