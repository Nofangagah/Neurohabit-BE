import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRoute from './routes/user.routes.ts';
import authRoute from './routes/auth.routes.ts';
import habitRoute from './routes/habit.routes.ts';
import habitLogRoute from './routes/habitlog.routes.ts';
import insightRoute from './routes/insight.routes.ts';


const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use('/user', userRoute);
app.use('/auth', authRoute);
app.use('/habit', habitRoute);
app.use('/habitlog', habitLogRoute);
app.use('/insight', insightRoute);

export default app;