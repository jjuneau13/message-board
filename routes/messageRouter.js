const { Router } = require("express");
const messageController = require("../controllers/messageController");
const messageRouter = Router();

messageRouter.get("/", messageController.homepageGet);

messageRouter.get("/new", messageController.userCreateGet);

messageRouter.get("/message/:index", messageController.messageGet);

messageRouter.post("/new", messageController.messageCreatePost);

messageRouter.post("/message/delete/:index", messageController.messageDelete);

module.exports = messageRouter;
