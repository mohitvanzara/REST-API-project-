const express = require("express");
const router = express.Router();
const {
  handleGetUserALL,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUser,
} = require("../controllers/user");

//routes
router
.route("/")
.get(handleGetUserALL)
.post(handleCreateNewUser);

//grouping
router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserById)
  .delete(handleDeleteUserById);



module.exports = router;
