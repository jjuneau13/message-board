const express = require("express");
const app = express();
const path = require("node:path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: true }));

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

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

app.listen(process.env.PORT || 3000, (error) => {
  if (error) {
    throw error;
  }
  console.log("listening on port 3000");
});
