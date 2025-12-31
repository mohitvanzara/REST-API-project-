const User = require("../models/user");
async function handleGetUserALL(req, res) {
  const AlluserDB = await User.find({});
  return res.json(AlluserDB);
}

async function handleGetUserById(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ status: "error", message: "user not found" });
  }
  return res.json(user);
}

async function handleUpdateUserById(req,res){
     // edit a user (partial update)
    await User.findByIdAndUpdate(req.params.id, {lastName: 'UpdatedLastName'});
    return res.json({msg:'updated successfully'});
}

async function handleDeleteUserById(req,res){
    // delete a user
    await User.findByIdAndDelete(req.params.id);
    return res.json({msg:'user deleted successfully'});
}

async function handleCreateNewUser(req,res){
    // create a user
  const body = req.body;
  if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.email ||
    !body.job_title ||
    !body.gender
  ) {
    return res.status(400).json({ status: "error", message: "missing fields" });
  }
  const result = await User.create({
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    jobTitle: body.job_title,
    gender: body.gender,
  });

  return res.status(201).json({ msg: "success",id: result._id });
}
module.exports = {
  handleGetUserALL,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUser,

};
