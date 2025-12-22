const express = require("express");
const { login, signUp } = require("../controllers/auth-controllers");

const authRouter = express.Router();

authRouter.post("/Login", login);
authRouter.post("/Signup", signUp);

module.exports = authRouter;
