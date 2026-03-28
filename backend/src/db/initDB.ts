import pool from "./db";

async function initDB() {
  try {
    await pool.query(`create table IF NOT EXISTS api_users(
      id serial PRIMARY KEY,
      username text UNIQUE NOT NULL,
      password_hash text NOT NULL,
      created_at timestamp DEFAULT NOW(),
      updated_at timestamp DEFAULT NOW(),
      CONSTRAINT username_length CHECK ((length(username))>3),
      CONSTRAINT username_lowercase CHECK (username=lower(username)),
      CONSTRAINT username_trim CHECK (username=trim(username))       
      )`);
    await pool.query(`create table IF NOT EXISTS api_key(
      id serial PRIMARY KEY,
      user_id integer NOT NULL REFERENCES api_users(id) ON DELETE CASCADE,
      key_prefix text NOT NULL,
      key_hash text UNIQUE NOT NULL,
      usage integer NOT NULL DEFAULT 0,
      status text NOT NULL DEFAULT 'active',
      start_window timestamp DEFAULT NOW(),
      suspended_until timestamp DEFAULT null,
      last_used_at timestamp DEFAULT null,
      created_at timestamp DEFAULT NOW(),
      updated_at timestamp DEFAULT NOW()
    )`)
    console.log("db started successfully");
  } catch (err) {
    if (err instanceof Error)
      console.error(err.message || "db could not be started aborting...");
    process.exit(1);
  }
}

export default initDB;
