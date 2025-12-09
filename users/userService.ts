import { Iuser, userModel } from "./userModel";

export class userService {
    async addUser(user: Iuser){
        return await userModel.create(user);
    }
    async getAllUsers(){
        return await userModel.find();
    }
}