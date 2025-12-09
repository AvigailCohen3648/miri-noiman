import { Router } from "express";
import { bookService } from "./bookService";

const service = new bookService();
export const bookRouter = Router();

bookRouter.post('/',async(req,res)=>{
   const book= await service.addBook(req.body);
    res.json(book);
})
bookRouter.get('/',async(req,res)=>{
    const books= await service.getAllBooks();
     res.json(books);
 })