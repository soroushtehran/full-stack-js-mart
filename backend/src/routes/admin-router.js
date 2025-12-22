const express = require("express");
const { getDashboard } = require("../controllers/admin-controllers");
const { authUser, isAdmin } = require("../middlewares/admin-middleware");

const adminRouter = express.Router();

adminRouter.use(authUser);
adminRouter.use(isAdmin);

adminRouter.get("/dashboard", getDashboard);

module.exports = adminRouter;
