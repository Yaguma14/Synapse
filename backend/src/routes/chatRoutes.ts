import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware';
import { checkMaintenance } from '../middleware/maintenanceMiddleware';
import { getUserChats, createChat, getChat, sendMessage, deleteChat, getAllChats } from '../controllers/chatController';

export const chatRouter = Router();

// Ruta de administrador (debe ir ANTES de /:id para no confundirse)
chatRouter.get('/all', requireAuth, requireAdmin, getAllChats);

// Rutas de usuario (con verificación de mantenimiento)
chatRouter.get('/', requireAuth, checkMaintenance, getUserChats);
chatRouter.post('/', requireAuth, checkMaintenance, createChat);
chatRouter.get('/:id', requireAuth, checkMaintenance, getChat);
chatRouter.post('/:id/messages', requireAuth, checkMaintenance, sendMessage);
chatRouter.delete('/:id', requireAuth, checkMaintenance, deleteChat);
