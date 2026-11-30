const express=require("express");
const {register,getUsers,deleteUser,updateUser,login}=require("../Controllers/StudentController");
const router=express.Router();

router.post("/",register); 
router.get("/",getUsers);

router.delete("/:id",deleteUser);

router.patch("/:id",updateUser);

router.post("/login",login)

module.exports=router;