require ("dotenv").config()
const express = require ("express")
const mongoose = require ("mongoose") 
const cors = require("cors")

const app = express()
const PORT = process.env.PORT || 1400

const corsOptions = require( "./config/corsOptions")
const connectDB = require("./config/dbConn")

connectDB()

app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))

app.use("/api/auth", require("./routes/authRoute"))
app.use("/api/products",require("./routes/ProductRoute"))
app.use("/api/basket",require("./routes/basketRoute"))


mongoose.connection.once('open',()=>{
    console.log("Connected to MongoDB")
    app.listen(PORT,()=>{ console.log(`Server running on port ${PORT}`)})    
})
mongoose.connection.on("error",err=>{
    console.log(err)
})
