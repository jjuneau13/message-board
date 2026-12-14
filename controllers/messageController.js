const db = require("../db/queries");

async function homepageGet(req, res) {
  const messages = await db.getMessages();
  res.render("index", { messages });
}

function userCreateGet(req, res) {
  res.render("new");
}

async function messageGet(req, res) {
  const { index } = req.params;
  const message = await db.getMessage(index);
  const { text, author, created } = message.rows[0];
  res.render("open-message", { text, author, created });
}

async function messageCreatePost(req, res) {
  const { author, message } = req.body;
  await db.postMessage(message, author, new Date());
  res.redirect("/");
}

module.exports = { homepageGet, userCreateGet, messageGet, messageCreatePost };
