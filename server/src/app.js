import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { config } from './config/env.js';
import { errorHandler } from './middleware/error.js';

// Routers (defined later but safe to import here)
import authRouter from './routes/auth.routes.js';
import booksRouter from './routes/books.routes.js';
import issuesRouter from './routes/issues.routes.js';
import usersRouter from './routes/users.routes.js';
import dashboardRouter from './routes/dashboard.routes.js';
import recommenderRouter from './routes/recommender.routes.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);
app.use('/api/books', booksRouter);
app.use('/api/issues', issuesRouter);
app.use('/api/users', usersRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/recommend', recommenderRouter);

app.use(errorHandler);

export default app;
