import mongoose from "mongoose";

export interface Iloan {
    bookId:  mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    createdAt?: Date;
}

const loanSchema = new mongoose.Schema<Iloan>({
    bookId: { type: mongoose.Types.ObjectId, ref: 'Book', required: true },
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now }
});

export const loanModel = mongoose.model<Iloan>('Loan', loanSchema);