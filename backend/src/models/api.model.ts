import pool from "../db/db";

export async function findUser(apiKeyHashed: string) {
  return pool.query(`select user_id,status,suspended_until,start_window,usage from api_key where key_hash=$1`, [apiKeyHashed])
}

export async function addUsage(apiKeyHashed: string) {
  await pool.query(`update api_key set usage=0,start_window=NOW() where key_hash=$1 AND NOW()-start_window> INTERVAL '1 hour'`, [apiKeyHashed])
  const response=await pool.query(`update api_key set usage=usage+1,updated_at=NOW(),last_used_at=NOW() where key_hash=$1 and usage<10 RETURNING usage`, [apiKeyHashed])
  if (response.rows.length === 0)
    return await markSuspended(apiKeyHashed)
  return response
}

export async function markSuspended(apiKeyHashed: string) {
  return pool.query(`update api_key set updated_at=NOW(),status='suspended',suspended_until=NOW() + INTERVAL '1 hour' where key_hash=$1 RETURNING status`, [apiKeyHashed])
}

export async function markActive(apiKeyHashed: string) {
  return pool.query(`update api_key set updated_at=NOW(),status='active',suspended_until=null,usage=1,start_window=NOW(),last_used_at=NOW() where key_hash = $1`, [apiKeyHashed])
}