import { bookModel, Ibook } from "./bookModel";

export class bookService {
    async addBook(book: Ibook){
        return await bookModel.create(book);
    }
    async getAllBooks(){
        return await bookModel.find();
    }
}