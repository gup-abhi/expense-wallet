import express from "express";
import { getTransactions, createTransaction, deleteTransaction, getTransactionsSummary } from '../controllers/transactions.controller.js'
const router = express.Router();

router.get('/:userId', getTransactions);

router.post('/', createTransaction);

router.delete('/:id', deleteTransaction);

router.get('/summary/:userId', getTransactionsSummary);

export default router;