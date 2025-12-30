import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { userRouter } from './routes/userRoutes';
import { agentRouter } from './routes/agentRoutes';
import { chatRouter } from './routes/chatRoutes';
import { settingRouter } from './routes/settingRoutes';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: false }));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/users', userRouter);
app.use('/agents', agentRouter);
app.use('/chats', chatRouter);
app.use('/settings', settingRouter);

const PORT = Number(process.env.PORT || 5000);

// Prisma se conecta automáticamente cuando se necesita (lazy connection)
app.listen(PORT, () => {
  console.log(`✅ API escuchando en http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});



