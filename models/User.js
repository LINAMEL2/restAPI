const mongoose = require("mongoose");

/*
  User Schema Definition
*/
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  age: {
    type: Number,
    required: true
  }
});

/*
  Export the model
*/
module.exports = mongoose.model("User", UserSchema);
