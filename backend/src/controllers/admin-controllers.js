const userModel = require("../models/user-model");

const getDashboard = async (req, res) => {
  const usersCount = await userModel.countDocuments();

  res.status(200).json({
    usersCount,
  });
};

module.exports = {
  getDashboard,
};
