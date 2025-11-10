import { Router } from 'express';
import { getAgents, postAgent, putAgent, removeAgent } from '../controllers/agentController';
import { requireAdmin, requireAuth } from '../middleware/authMiddleware';

export const agentRouter = Router();

agentRouter.get('/', getAgents);
agentRouter.post('/', requireAuth, requireAdmin, postAgent);
agentRouter.put('/:id', requireAuth, requireAdmin, putAgent);
agentRouter.delete('/:id', requireAuth, requireAdmin, removeAgent);



