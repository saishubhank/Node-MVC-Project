const express = require("express");
const UserRouter = express.Router();
const {createUserHandler, getUserById, getAllUsers, deleteUserById} = require("../controller/UserController");

const checkInput = function(req,res,next){
  if(req.method === "POST"){
    const userDetails = req.body;

    if(!userDetails || Object.keys(userDetails).length === 0){
      return res.status(400).json({
        status:"Failed",
        message:"Please provide user details in the request body"
      });
    }

    next();
  } else {
    next();
  }
};


UserRouter.get("/",getAllUsers);
UserRouter.post("/",checkInput,createUserHandler);
UserRouter.get("/:elementId",getUserById)
UserRouter.delete("/:elementId",deleteUserById);

module.exports = UserRouter;