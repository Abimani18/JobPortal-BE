const express = require("express");
const UserController = require("../controller/UserController");
// const Auth = require("../middleware/Auth");

const UserRouter = express.Router();
UserRouter.post("/register",UserController.register);
UserRouter.post("/login",UserController.login);


module.exports = UserRouter;

