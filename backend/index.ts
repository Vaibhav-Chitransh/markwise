import express from 'express';
import cors from 'cors';
const app = express();

import authRoutes from './routes/auth.route';
import bookmarkRoutes from './routes/bookmark.route';
import { PORT } from './utils/constants';
import { authMiddleware } from './middlewares/auth.middleware';

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use('/', authRoutes);
app.use('/', authMiddleware, bookmarkRoutes);

app.listen(PORT || 3000, () => {
    console.log("Server is up and running");
});