import express from "express"
import { loginLogic,signupLogic } from "../controllers/user.controller"

const userRouter=express.Router()

userRouter.post("/login",loginLogic)
userRouter.post("/signup",signupLogic)

export default userRouter