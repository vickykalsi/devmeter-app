import pool from "../db/db"

export async function editUsername(newUsername: string, id: string) {
  return pool.query(`update api_users set username=$1,updated_at=NOW() where id=$2`, [newUsername, id])
}

export async function checkUsername(newUsername: string) {
  return pool.query(`select username from api_users where username=$1`, [newUsername])
}

export async function getUsername(id: string) {
  return pool.query(`select username from api_users where id=$1`, [id])
}

export async function getUserKeys(id: string) {
  return pool.query(`select id,key_prefix,status,suspended_until from api_key where user_id=$1`, [id])
}

export async function deleteKey(id: string) {
  return pool.query(`delete from api_key where id = $1`, [id])
}

export async function createKey(id: string, apiKeyHashed: string, apiKey: string) {
  return pool.query(`insert into api_key(user_id,key_prefix,key_hash) values($1,$2,$3) returning id,key_prefix,status`, [id, apiKey.slice(0, 8), apiKeyHashed])
}

export async function markActive(keyId: string) {
  return pool.query(`update api_key set updated_at=NOW(),status='active',suspended_until=null,usage=1 where id=$1`, [keyId])
}

export async function markInactive(keyId: string) {
  return pool.query(`update api_key set updated_at=NOW(),status='inactive' where id=$1`, [keyId])
}