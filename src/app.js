const express = require("express")
const cors = require("cors")
const  userRouter  = require("./routes/userRoutes")
const imageRouter = require("./routes/imageGenerateRoutes")


const app =express()

app.use(express.json())
app.use(cors())

app.use("/api/user",userRouter)
app.use("/api/image",imageRouter)
app.get ("/",(req,res)=>{
    res.send("hello ayush")
});
    


module.exports = app

