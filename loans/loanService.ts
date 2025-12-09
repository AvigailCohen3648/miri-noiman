import mongoose from "mongoose";
import { Iloan, loanModel } from "./loanModel";

export class loanService {
    async addloan(loan: Iloan){
        return await loanModel.create(loan);
    }
    async getAllloans(){
        return await loanModel.find();
    }
    // async getLoansByUserId(userId: string) {
    //     return await loanModel.find({ userId })
    //       .populate('userId', 'name')
    //       .populate('bookId', 'author');
    //   }
    async getLoansByUserId(userId: string) {
        return await loanModel.find({ userId })
          .populate('userId', 'name birthDate') 
          .populate('bookId', 'name author'); 
     }
}