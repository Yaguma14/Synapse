import { Router } from 'express';
import { agentRespond, getUserChats, postChat } from '../controllers/chatController';
import { requireAuth } from '../middleware/authMiddleware';

export const chatRouter = Router();

chatRouter.get('/:userId', requireAuth, getUserChats);
chatRouter.post('/', requireAuth, postChat);
chatRouter.post('/:agentId/respond', requireAuth, agentRespond);



