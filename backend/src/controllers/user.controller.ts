import { Request, Response } from "express"
import { login, signup } from "../models/user.model"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export async function loginLogic(req: Request, res: Response) {
  try {
    const username: string = req.body.username.trim().toLowerCase(), password: string = req.body.password.trim()
    if (!username || username.length <= 3)
      return res.status(400).json({ success: false, message: `username must be more than 3 characters long` })
    const response = await login(username)
    if (response.rows.length === 0)
      return res.status(400).json({ success: false, message: `no such user found` })
    if (await bcrypt.compare(password, response.rows[0].password_hash)) {
      const token = jwt.sign({ id: response.rows[0].id }, process.env.JWT_SECRET_STRING!, { expiresIn: "1h" })
      res.cookie("token", token, { secure: process.env.NODE_ENV === "production", httpOnly: true, sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" })
      return res.status(200).json({ success: true, message: `successful login` })
    }
    else
      return res.status(401).json({ success: false, message: `incorrect credentials used` })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}

export async function signupLogic(req: Request, res: Response) {
  try {
    const username: string = req.body.username.trim().toLowerCase(), password: string = req.body.password.trim()
    if (!username || username.length <= 3)
      return res.status(400).json({ success: false, message: `username must be more than 3 characters long` })
    const passwordRegExp = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/
    if (!passwordRegExp.test(password))
      return res.status(400).json({ success: false, message: `password must be atleast 8 characters long with one lowercase, one uppercase and one special character` })
    const hashedPassword = await bcrypt.hash(password, 10)
    await signup(username, hashedPassword)
    return res.status(201).json({ success: true, message: `signup successful,  now use your credentials to log in` })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}
