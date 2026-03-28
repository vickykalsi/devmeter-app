import { Request, Response } from "express"
import { checkUsername, editUsername, getUsername, getUserKeys, createKey, deleteKey, markActive, markInactive } from "../models/auth.model"
import crypto from "crypto"

export async function logoutLogic(req: Request, res: Response) {
  res.clearCookie("token", { secure: process.env.NODE_ENV === "production", httpOnly: true, sameSite: process.env.NODE_ENV === "production" ? "none" : "lax" })
  return res.status(200).json({ success: true, message: `successful logout` })
}

export async function editUsernameLogic(req: Request, res: Response) {
  try {
    const newUsername: string = req.body.newUsername.trim().toLowerCase(), id = req.user!.id
    if (!id)
      return res.status(401).json({ success: false, message: `unauthorized access` })
    if (!newUsername || newUsername.length <= 3)
      return res.status(400).json({ success: false, message: `username must be more than 3 characters long` })
    const response1 = await checkUsername(newUsername)
    if (response1.rows.length > 0)
      return res.status(400).json({ success: false, message: `username already exists` })
    const response2 = await editUsername(newUsername, id)
    return res.status(200).json({ success: true, message: `username successfully changed` })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}

export async function getUsernameLogic(req: Request, res: Response) {
  try {
    const id = req.user!.id
    if (!id)
      return res.status(401).json({ success: false, message: `unauthorized access` })
    const response = await getUsername(id)
    return res.status(200).json({ success: true, data: { username: response.rows[0].username } })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}

export async function getUserKeysLogic(req: Request, res: Response) {
  try {
    const userId = req.user!.id
    if (!userId)
      return res.status(401).json({ success: false, message: `unauthorized access` })
    const response1 = await getUserKeys(userId)
    const suspendedKeys = response1.rows.filter(row => row.status === "suspended" && row.suspended_until && Date.now() > new Date(row.suspended_until).getTime())
    const suspendedKeysIds = suspendedKeys.map(key => key.id)
    const promises = suspendedKeysIds.map(id => markActive(id))
    await Promise.all(promises)
    const response2 = await getUserKeys(userId)
    return res.status(200).json({ success: true, data: response2.rows })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}

export async function deleteKeyLogic(req: Request, res: Response) {
  try {
    const id = req.body.id
    const response = await deleteKey(id)
    return res.status(200).json({ success: true, message: `api key deleted` })
  }
  catch (err) {
    if (err instanceof Error) {
      return res.status(500).json({ success: false, message: `internal server error` })
    }
  }
}

export async function createKeyLogic(req: Request, res: Response) {
  try {
    const id = req.user!.id
    if (!id)
      return res.status(401).json({ success: false, message: `unauthorized access` })
    const randomPart = crypto.randomBytes(32).toString("hex")
    const apiKey = "dm_" + randomPart
    const apiKeyHashed = crypto.createHash("sha256").update(apiKey).digest("hex")
    const response = await createKey(id, apiKeyHashed, apiKey)
    return res.status(201).json({ success: true, message: `api key generated`, data: { id: response.rows[0].id, key_prefix: response.rows[0].key_prefix, status: response.rows[0].status, key: apiKey } })
  }
  catch (err) {
    if (err instanceof Error) {
      return res.status(500).json({ success: false, message: `internal server error` })
    }
  }
}

export async function markActiveLogic(req: Request, res: Response) {
  try {
    const id = req.user!.id, keyId = req.body.keyId
    if (!id)
      return res.status(401).json({ success: false, message: `unauthorized access` })
    const response = await markActive(keyId)
    return res.status(200).json({ success: true, message: `api key activated` })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}

export async function markInactiveLogic(req: Request, res: Response) {
  try {
    const id = req.user!.id, keyId = req.body.keyId
    if (!id)
      return res.status(401).json({ success: false, message: `unauthorized access` })
    const response = await markInactive(keyId)
    return res.status(200).json({ success: true, message: `api key deactivated` })
  }
  catch (err) {
    if (err instanceof Error)
      return res.status(500).json({ success: false, message: `internal server error` })
  }
}