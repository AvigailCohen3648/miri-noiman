import mongoose, { Schema } from "mongoose";

export interface Ibook {
    name: string;
    author: string;
}
const bookSchema = new Schema<Ibook>({
    name: {type:String, required: true},
    author: {type: String, required: true}
})

export const bookModel = mongoose.model<Ibook>('Book', bookSchema);