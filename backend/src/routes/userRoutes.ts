import { Router } from 'express';
import { login, me, register, getAllUsers, getStats } from '../controllers/userController';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware';

export const userRouter = Router();

userRouter.post('/register', register);
userRouter.post('/login', login);
userRouter.get('/me', requireAuth, me);

// Rutas de administrador
userRouter.get('/list', requireAuth, requireAdmin, getAllUsers);
userRouter.get('/stats', requireAuth, requireAdmin, getStats);



