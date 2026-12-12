const { Router } = require("express");
const messageController = require("../controllers/messageController");
const messageRouter = Router();

messageRouter.get("/", (req, res) => {
  res.render("index", { messages });
});

messageRouter.get("/new", (req, res) => {
  res.render("new");
});

messageRouter.get("/message/:index", (req, res) => {
  const { index } = req.params;
  const [{ text, user, added }] = messages.filter((item, i) => i == index);
  res.render("open-message", { text, user, added });
});

messageRouter.post("/new", (req, res) => {
  messages.push({
    text: req.body.message,
    user: req.body.author,
    added: new Date(),
  });
  res.redirect("/");
});
