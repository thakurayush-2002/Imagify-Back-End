const express = require("express");
const {registerUser,loginUser, userCredits, paymentRazorpay, verifyRazorpay} = require("../controllers/userControllers");
const userAuth = require("../middlewares/auth");

const userRouter = express.Router()

userRouter.post("/register",registerUser)  //http:localhost:3000/api/user/register
userRouter.post("/login",loginUser)        //http:localhost:3000/api/user/login
userRouter.get("/credits", userAuth, userCredits)
userRouter.post("/pay-razor", userAuth, paymentRazorpay)
userRouter.post("/verify-razor", verifyRazorpay)

module.exports = userRouter