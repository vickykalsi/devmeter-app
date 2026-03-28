import pool from "../db/db"

export async function login(username: string) {
  return pool.query(`select id,password_hash from api_users where username=$1`, [username])
}

export async function signup(username: string, password_hash: string) {
  return pool.query(`insert into api_users(username,password_hash) values($1,$2) returning id`, [username, password_hash])
}