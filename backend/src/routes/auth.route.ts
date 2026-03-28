import express from "express"
import { logoutLogic, editUsernameLogic, getUsernameLogic, getUserKeysLogic,deleteKeyLogic,createKeyLogic,markActiveLogic ,markInactiveLogic} from "../controllers/auth.controller"

const authRouter = express.Router()

authRouter.post("/logout", logoutLogic)
authRouter.post("/edit-username", editUsernameLogic)
authRouter.get("/get-username", getUsernameLogic)
authRouter.get("/get-user-keys", getUserKeysLogic)
authRouter.post("/delete",deleteKeyLogic)
authRouter.get("/create",createKeyLogic)
authRouter.post("/mark-active",markActiveLogic)
authRouter.post("/mark-inactive",markInactiveLogic)

export default authRouter