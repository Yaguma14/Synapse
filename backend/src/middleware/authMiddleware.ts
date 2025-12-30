import { NextFunction, Request, Response } from 'express';
import { verifyJwt } from '../config/jwt';
import { error } from '../utils/response';

export type AuthPayload = { userId: number; role: 'user' | 'admin' };

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: AuthPayload;
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined;
  if (!token) return error(res, 'Token requerido', 401);
  try {
    const payload = verifyJwt<AuthPayload>(token);
    req.auth = payload;
    next();
  } catch {
    return error(res, 'Token inválido', 401);
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.auth) return error(res, 'No autenticado', 401);
  if (req.auth.role !== 'admin') return error(res, 'Permisos insuficientes', 403);
  next();
}

// Middleware opcional: intenta autenticar pero no falla si no hay token
export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined;
  if (token) {
    try {
      const payload = verifyJwt<AuthPayload>(token);
      req.auth = payload;
    } catch {
      // Token inválido, pero no falla - continúa sin auth
    }
  }
  next();
}



