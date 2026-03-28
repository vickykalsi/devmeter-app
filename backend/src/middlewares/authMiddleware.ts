import { Request, Response, NextFunction } from "express";
import jwt,{JwtPayload} from "jsonwebtoken";

function authMiddleware(req: Request, res: Response, next: NextFunction): void | Response {
  try {
    const token: string = req?.cookies?.token
    if (!token)
      return res.status(401).json({ success: false, message: `cookie not found, kindly login again` })
    const decoded= jwt.verify(token, process.env.JWT_SECRET_STRING!) as JwtPayload & {id:string}
    req.user = { id: decoded.id }
    next();
  }
  catch (err) {
    res.status(401).json({ success: false, message: `session expired, kindly login again` })
  }
}

export default authMiddleware