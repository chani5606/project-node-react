const Basket = require("../models/Basket")
//create +update
const createBasket = async (req, res) => {
    const { productId, countProduct } = req.body
    console.log(countProduct, productId);
    if (!productId || !countProduct)
        return res.status(400).json({ message: "all fileds are required" })
    const foundBasket = await Basket.findOne({ userId: req.user._id, productId: productId }).exec()

    if (foundBasket) {
        foundBasket.countProduct+=countProduct
        console.log(foundBasket.countProduct);
        const updateBasket = await foundBasket.save()
        if (updateBasket)
            return res.status(200).json({ message: "tne basket updated" })
        else
            return res.status(400).json({ message: "Unavailable basket" })
    }
    else {
        const newBasket = await Basket.create({ userId: req.user._id, productId: productId, countProduct: countProduct })
        if (newBasket)
            return res.status(201).json({ message: "creat basket" })
        else
            return res.status(400).json({ message: "Unavailable basket" })
    }

}
//update
// const updateBasket = async (req, res) => {
//     const { productId, countProduct } = req.body
//     if (!productId || !countProduct)
//         return res.status(400).json({ message: "All the fildes are required" })
//     const foundBasket = await Basket.findOne({ userId: req.user._id, productId: productId }).exec()
//     if (!foundBasket)
//         return res.status(400).json({ message: "not found basket" })
//     foundBasket.countProduct += countProduct
//     const updateBasket = await foundBasket.save()
//     if (updateBasket)
//         return res.status(400).json({ message: "tne basket updated" })
//     else
//         return res.status(400).json({ message: "Unavailable basket" })
// }

const deleteBasket = async (req, res) => {
    const { productId } = req.body
    if (!productId)
        return res.status(400).json({ message: "All the fildes are required" })
    const deleteBsk = await Basket.findOne({ userId: req.user._id, productId: productId }).exec()
    if (!deleteBsk)
        return res.status(400).json({ message: "basket not found" })
    const result = await deleteBsk.deleteOne()
    const mess = "basket deleted"
    res.json(mess)

}



//getById
const getBasketById = async (req, res) => {
    const basket = await Basket.find({ userId: req.user._id }).populate("productId").lean()
    console.log(req.user._id)
    if (!basket)
        return res.status(400).json({ message: "No basket found" })
    res.json(basket)
}

module.exports = { getBasketById, deleteBasket, createBasket }