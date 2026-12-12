const express = require("express");
const script = require("./db/script");
const messageRouter = require("./routes/messageRouter");
const app = express();
const path = require("node:path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));
app.use("/", messageRouter);

app.listen(process.env.PORT || 3000, (error) => {
  if (error) {
    throw error;
  }
  console.log("listening on port 3000");
});
