const checkSignup = require("../validators/sign-up-validator");
const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { deleteProperty } = require("../utils/user-utils");

const login = async (req, res) => {
  const { identifier, password } = req.body;
  console.log("req.headers => ", req.headers);
  const user = await userModel
    .findOne({ $or: [{ email: identifier }, { username: identifier }] })
    .select("-__v -createdAt -updatedAt");

  if (!user) {
    return res.status(401).json({
      message: "there is no user with this email or username",
    });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    return res.status(401).json({
      message: "password is not correct",
    });
  }

  const newUser = deleteProperty(user, ["password"]);
  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  return res.send({ user: newUser, accessToken });
};

const signUp = async (req, res) => {
  const isValidBody = checkSignup(req.body);
  if (isValidBody !== true) {
    return res.status(422).json({
      message: isValidBody.message || isValidBody[0].message,
    });
  }

  const { username, email, fullname, password } = req.body;
  const isUserExist = await userModel.findOne({ $or: [{ email }, { username }] });

  if (isUserExist) {
    return res.status(400).json({
      message: "the user has already existed",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const userCount = await userModel.countDocuments();

  const newUserDataModel = {
    username,
    email,
    fullname,
    password: hashedPassword,
    role: userCount === 0 ? "ADMIN" : "USER",
  };

  const user = await userModel.create(newUserDataModel);
  // const userObject = newUser.toObject();
  // Reflect.deleteProperty(userObject, "password");
  // delete userObject.password;

  const newUser = deleteProperty(user, ["password"]);
  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.status(201).json({ user: newUser, accessToken });
};

module.exports = {
  login,
  signUp,
};
