import { Router } from 'express';
import { getAgents, postAgent, putAgent, removeAgent } from '../controllers/agentController';
import { requireAdmin, requireAuth, optionalAuth } from '../middleware/authMiddleware';
import { checkMaintenance } from '../middleware/maintenanceMiddleware';

export const agentRouter = Router();

// Listar agentes (con verificación de mantenimiento)
agentRouter.get('/', optionalAuth, checkMaintenance, getAgents);

// Rutas de admin (sin verificación de mantenimiento - admins siempre pueden acceder)
agentRouter.post('/', requireAuth, requireAdmin, postAgent);
agentRouter.put('/:id', requireAuth, requireAdmin, putAgent);
agentRouter.delete('/:id', requireAuth, requireAdmin, removeAgent);



