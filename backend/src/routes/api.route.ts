import express from "express"
import { useApiLogic} from "../controllers/api.controller"

const apiRouter=express.Router()

apiRouter.get("/use",useApiLogic)

export default apiRouter