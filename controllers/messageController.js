const db = require("../db/queries");
const { body, matchedData, validationResult } = require("express-validator");

const validateMessage = [
  body("author")
    .trim()
    .isLength({ max: 20 })
    .withMessage("Author must be less than 20 characters"),
  body("message")
    .trim()
    .isLength({ max: 255 })
    .withMessage("Message must be less than 255 characters"),
];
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
  res.render("open-message", { text, author, created, index });
}

const messageCreatePost = [
  validateMessage,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("new");
    }
    const { author, message } = matchedData(req);
    await db.postMessage(message, author, new Date());
    res.redirect("/");
  },
];

async function messageDelete(req, res) {
  const { index } = req.params;
  await db.deleteMessage(index);
  res.redirect("/");
}

module.exports = {
  homepageGet,
  userCreateGet,
  messageGet,
  messageCreatePost,
  messageDelete,
};
