
const User = require("../models/user");

async function handleGetAllUsers(req, res) {
  const allDbUsers = await User.find({});
  return res.json(allDbUsers);
}

async function handleGetUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "user not found" });
  return res.json(user);
}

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

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true } // Yeh updated document return karega
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found in database" });
    }

    return res.json({ status: "Success", user: updatedUser });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
}

async function handleDeleteUserById(req, res) {
  await User.findByIdAndDelete(req.params.id);
  return res.json({ status: " user deleted Successfully" ,id: User._id});
}

async function handleCreateNewUser(req, res) {
  const body = req.body;
  if (
    !body ||
    !body.first_name ||

    !body.email ||
    !body.gender ||
    !body.job_title
  ) {
    return res.status(400).json({ msg: "All fields are req..." });
  }

  const result = await User.create({
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    gender: body.gender,
    jobTitle: body.job_title,
  });

  return res.status(201).json({ msg: "success", id: result._id });
}


module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUser,
};