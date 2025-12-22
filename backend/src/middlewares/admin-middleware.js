const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");

const authUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
      return res.status(401).json({
        message: "Unauthorized, token missiongs",
      });
    }
    const token = authHeader.split(" ")?.[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded?.Id);

    if (!user) {
      return res.status(401).json({
        message: "user not found",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized, invalid or expired token",
    });
  }
};

const isAdmin = async (req, res, next) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  const isAdmin = user.role === "ADMIN";

  if (!isAdmin) {
    return res.status(403).json({
      message: "Access denied",
    });
  }

  next();
};

module.exports = {
  authUser,
  isAdmin,
};
