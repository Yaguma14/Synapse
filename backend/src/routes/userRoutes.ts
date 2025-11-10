import { Router } from 'express';
import { login, me, register } from '../controllers/userController';
import { requireAuth } from '../middleware/authMiddleware';

export const userRouter = Router();

userRouter.post('/register', register);
userRouter.post('/login', login);
userRouter.get('/me', requireAuth, me);



