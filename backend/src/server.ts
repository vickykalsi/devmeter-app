import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import initDB from "./db/initDB";
import authMiddleware from "./middlewares/authMiddleware";
import authRouter from "./routes/auth.route";
import userRouter from "./routes/user.route";
import apiRouter from "./routes/api.route";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

if (process.env.NODE_ENV === "production") app.set("trust proxy", 1);

app.use(cors({ origin: process.env.FRONTEND_BASE_URL, credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use("/user",userRouter)
app.use("/auth", authMiddleware,authRouter)
app.use("/api",apiRouter)

async function startServer() {
  await initDB();
  app.listen(PORT, () => {
    console.log(`server is listening at port : ${PORT}`);
  });
}

startServer()
