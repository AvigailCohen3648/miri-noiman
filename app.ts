import express from 'express';
import { myDB } from './db';
import { userRouter } from './users/userRoute';
import { bookRouter } from './books/bookRoute';
import { loanRouter } from './loans/loanRoute';

const app = express();
app.use(express.json());

myDB.getDB();

// Routes
app.use('/users', userRouter);
app.use('/books', bookRouter);
app.use('/loans', loanRouter);
// Error handler
app.use((err: Error, req: any, res: any, next: any) => {
  res.status(500).send(err.message);
});

export default app;
