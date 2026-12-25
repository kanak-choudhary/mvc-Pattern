const User = require("../models/users");
const bcrypt = require("bcrypt");

// Create new user

async function handleCreateNewUser(req, res) {
  const body = req.body;

  try{

 if (
    !body ||
    !body.firstName ||
    !body.email ||
    !body.gender ||
    !body.password
  ) {
    return res.status(400).json({
      msg: "All required fields are mandatory",
    });
  }

  // Password hashing
  const hashedPassword = await bcrypt.hash(body.password, 12);

  // create user 
  const result = await User.create({
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
    gender: body.gender,
    jobTitle: body.jobTitle,
     password: hashedPassword
  });

  return res
    .status(201)
    .json({ msg: "New User created successfully", id: result._id, UserId: result.userId });
}
catch (error) {
        console.error(error);
        return res.status(500).json({
            msg: "Internal Server Error"
        });
    }
}

// Get all users
async function handleGetAllUsers(req, res) {
  const allDbUsers = await User.find({});
  return res.json(allDbUsers);
}

// Get user by ID
async function handleGetUserById(req, res) {



  const user = await User.findOne({ userId: req.params.userId });
  if (!user) return res.status(404).json({ error: "user not found" });
  return res.json(user);
}

// Update user by ID
async function handleUpdateUserById(req, res) {
  try {
    const body = req.body;

    // Postman ke snake_case keys ko Schema ke camelCase keys se map karein
    const updateData = {};
    if (body.first_name) updateData.firstName = body.first_name;
    if (body.last_name) updateData.lastName = body.last_name;
    if (body.email) updateData.email = body.email;
    if (body.gender) updateData.gender = body.gender;
    if (body.job_title) updateData.jobTitle = body.job_title;

    const updatedUser = await User.findOneAndUpdate(
      { userId: req.params.userId },
      updateData,
      { new: true }, // Yeh updated document return karega
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found in database" });
    }

    return res.json({ status: "Success", user: updatedUser });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}
// Delete user by ID
async function handleDeleteUserById(req, res) {

  
  await User.findOneAndDelete({ userId: req.params.userId });
  return res.json({ status: " user deleted Successfully", id: User._id });
}



module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUser,
};
