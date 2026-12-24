const express = require("express");
const User = require("../models/users.js");

const userRoute = express.Router();

userRoute.get("/:userId", async (req, res) => {
  try {
    const user = await User.findOne({
      userId: req.params.userId,
    });

    if (!user) {
      return res.status(404).send("User not found");
    }

    return res.render("user", { user });
    
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
});

module.exports = userRoute;
