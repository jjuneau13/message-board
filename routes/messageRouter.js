const { Router } = require("express");
const messageController = require("../controllers/messageController");
const messageRouter = Router();

messageRouter.get("/");
app.get("/", (req, res) => {
  res.render("index", { messages });
});

app.get("/new", (req, res) => {
  res.render("new");
});

app.get("/message/:index", (req, res) => {
  const { index } = req.params;
  const [{ text, user, added }] = messages.filter((item, i) => i == index);
  res.render("open-message", { text, user, added });
});

app.post("/new", (req, res) => {
  messages.push({
    text: req.body.message,
    user: req.body.author,
    added: new Date(),
  });
  res.redirect("/");
});
