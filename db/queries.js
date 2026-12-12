const pool = require("./pool");

async function insertUser(user) {
  await pool.query(
    "INSERT INTO messages VALUES ($1)"[(message.author, message.text)],
  );
}
