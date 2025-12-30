import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware';
import { getAllSettings, getSetting, updateSetting, bulkUpdateSettings } from '../controllers/settingController';

export const settingRouter = Router();

// Todas las rutas requieren autenticación de admin
settingRouter.get('/', requireAuth, requireAdmin, getAllSettings);
settingRouter.get('/:key', requireAuth, requireAdmin, getSetting);
settingRouter.put('/:key', requireAuth, requireAdmin, updateSetting);
settingRouter.put('/bulk/update', requireAuth, requireAdmin, bulkUpdateSettings);




