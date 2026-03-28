import { Request, Response } from "express";
import { addUsage, findUser,markActive } from "../models/api.model";
import crypto from "crypto"

export async function useApiLogic(req: Request, res: Response) {
  try {
    const apiKey = req.get("x-api-key")
    if (!apiKey)
      return res.status(401).json({ success: false, message: `unauthorized access` })
    const apiKeyHashed = crypto.createHash("sha256").update(apiKey).digest("hex")
    const response1 = await findUser(apiKeyHashed)
    if (response1.rows.length === 0)
      return res.status(400).json({ success: false, message: `invalid api key used` })
    if (response1.rows[0].status === 'inactive')
      return res.status(403).json({ success: false, message: `inactive api key used, kindly reactivate the key before using it` })
    else if (response1.rows[0].status === 'suspended') {
      if (new Date() < new Date(response1.rows[0].suspended_until))
        return res.status(403).json({ success: false, message: `api key is suspended due to rate limit exceed, kindly try after some time` })
      else {
        await markActive(apiKeyHashed)
        return res.status(200).json({ success: true, message: `api usage recorded` })
      }
    }
    const response2 = await addUsage(apiKeyHashed)
    if (response2.rows[0].status === 'suspended')
      return res.status(429).json({ success: false, message: `rate limit exceeded` })
    res.status(200).json({ success: true, message: `api usage recorded` })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}
