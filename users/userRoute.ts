import { Router } from "express";
import { userService } from "./userService";

const service = new userService();
export const userRouter = Router();

userRouter.post('/',async(req,res)=>{
   const user= await service.addUser(req.body);
    res.json(user);
})
userRouter.get('/',async(req,res)=>{
    const users= await service.getAllUsers();
     res.json(users);
 })