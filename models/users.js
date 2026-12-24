const mongoose = require("mongoose");

const { v4: uuidv4 } = require("uuid");  // 

const userSchema = new mongoose.Schema(

  
  {
    userId : {
      type: String,
      default: () => uuidv4(),
      unique: true,
      immutable: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    jobTitle: {
      type: String,
    },
    gender: {
      type: String,
    },
    password: {
    type: String,
    required: true,
}
  },
  { timestamps: true }
);

const User = mongoose.model("user", userSchema);

module.exports = User;