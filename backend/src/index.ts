import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db';
import { userRouter } from './routes/userRoutes';
import { agentRouter } from './routes/agentRoutes';
import { chatRouter } from './routes/chatRoutes';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: false }));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/users', userRouter);
app.use('/agents', agentRouter);
app.use('/chats', chatRouter);

const PORT = Number(process.env.PORT || 5000);

connectDB().then(() => {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API escuchando en http://localhost:${PORT}`);
  });
});



