const Validator = require("fastest-validator");

const validator = new Validator();

const schema = {
  username: {
    type: "string",
    min: 2,
    max: 50,
    trim: true,
  },
  fullname: {
    type: "string",
    min: 2,
    max: 50,
    trim: true,
  },
  email: {
    type: "email",
  },
  password: {
    type: "string",
    min: 6,
    max: 50,
  },
  confirmPassword: {
    type: "equal",
    field: "password",
    messages: {
      equal: "Passwords do not match",
    },
  },
  //   role: "USER",
};

const checkSignup = validator.compile(schema);

module.exports = checkSignup;
