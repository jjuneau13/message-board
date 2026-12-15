const pool = require("./pool");

async function getMessages() {
  const messages = await pool.query("SELECT * FROM messages");
  return messages;
}

async function getMessage(index) {
  const message = await pool.query("SELECT * FROM messages WHERE id = $1", [
    index,
  ]);
  return message;
}

async function postMessage(text, user, added) {
  await pool.query(
    "INSERT INTO messages (author, text, created) VALUES ($1, $2, $3)",
    [user, text, added],
  );
}

async function deleteMessage(index) {
  await pool.query("DELETE FROM messages WHERE id = $1", [index]);
}

module.exports = { postMessage, getMessages, getMessage, deleteMessage };
