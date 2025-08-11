import express from 'express';
import { config } from 'dotenv';
import { initDB } from './config/db.js';
import ratelimiter from './middleware/rateLimter.js';
import transactionsRoutes from './routes/transactions.route.js';

config();

const app = express();

app.use(ratelimiter);
app.use(express.json());

app.use('/api/transactions', transactionsRoutes);   

initDB().then(() => {
    app.listen(process.env.PORT || 5001, () => {
        console.log(`Server is running on port ${process.env.PORT || 5001}`);
    });
}).catch(error => {
    console.error('Error starting the server:', error);
    process.exit(1); // status 1 indicates an error
});