import { Router } from "express";
import { loanService } from "./loanService";

const service = new loanService();
export const loanRouter = Router();

loanRouter.post('/',async(req,res)=>{
   const loan= await service.addloan(req.body);
    res.json(loan);
})
loanRouter.get('/',async(req,res)=>{
    const loans= await service.getAllloans();
     res.json(loans);
 })
loanRouter.get('/byId/:userId', async (req, res) => {
    const { userId } = req.params;
    const loans = await service.getLoansByUserId(userId);
    res.json(loans);
})