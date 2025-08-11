import { sql } from '../config/db.js'

export const getTransactions = async (req, res) => {
    const { userId } = req.params;
    try {
        const transactions = await sql`SELECT * FROM transactions WHERE user_id = ${userId} ORDER BY created_at DESC`;
        res.status(200).json(transactions);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const createTransaction = async (req, res) => {
    try {
        const { title, amount, category, user_id } = req.body;

        if (!title || amount === undefined || !category || !user_id) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const transaction = await sql`INSERT INTO transactions (user_id, title, amount, category) VALUES (${user_id}, ${title}, ${amount}, ${category}) RETURNING *`;
        
        console.log('Transaction created:', transaction[0]);
        res.status(201).json(transaction[0]);
    } catch (error) {
        console.error('Error creating transaction:', error);
        res.status(500).json({ message : 'Internal server error' });
    }
};


export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(parseInt(id))) {
            return res.status(400).json({ message: 'Invalid transaction ID' });
        }

        const result = await sql`DELETE FROM transactions WHERE id = ${id} RETURNING *`;
        
        if (result.length === 0) {
            return res.status(404).json({ message: 'Transaction not found' });
        }
        console.log('Transaction deleted:', result[0]);
        res.status(200).json(result[0]);
    } catch (error) {
        console.error('Error deleting transaction:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};


export const getTransactionsSummary = async (req, res) => {
    const { userId } = req.params;
    try {
        const balance = await sql`
            SELECT COALESCE(SUM(amount), 0) AS balance
            FROM transactions
            WHERE user_id = ${userId}
        `;

        const income = await sql`
            SELECT COALESCE(SUM(amount), 0) AS income
            FROM transactions
            WHERE user_id = ${userId} AND amount > 0
        `;

        const expenses = await sql`
            SELECT COALESCE(SUM(amount), 0) AS expenses
            FROM transactions
            WHERE user_id = ${userId} AND amount < 0
        `;

        res.status(200).json({
            balance: parseFloat(balance[0].balance),
            income: parseFloat(income[0].income),
            expenses: parseFloat(expenses[0].expenses)
        });
    } catch (error) {
        console.error('Error fetching transaction summary:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};