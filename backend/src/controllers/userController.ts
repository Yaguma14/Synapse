import { Request, Response } from 'express';
import { created, error, ok } from '../utils/response';
import { createUser, findUserByEmail, validatePassword } from '../services/userService';
import { signJwt } from '../config/jwt';

export async function register(req: Request, res: Response) {
  try {
    const { email, password } = req.body as { email: string; password: string };
    if (!email || !password) return error(res, 'Email y contraseña requeridos', 400);
    const exists = await findUserByEmail(email);
    if (exists) return error(res, 'El email ya está registrado', 409);
    const user = await createUser(email, password);
    return created(res, { id: user.id, email: user.email, role: user.role });
  } catch (e) {
    return error(res);
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const user = await findUserByEmail(email);
    if (!user) return error(res, 'Credenciales inválidas', 401);
    const valid = await validatePassword(password, user.password);
    if (!valid) return error(res, 'Credenciales inválidas', 401);
    const token = signJwt({ userId: user.id, role: user.role });
    return ok(res, { token, user: { id: user.id, email: user.email, role: user.role } }, 'Login exitoso');
  } catch (e) {
    return error(res);
  }
}

export async function me(req: Request, res: Response) {
  try {
    const auth = req.auth!;
    return ok(res, { id: auth.userId, role: auth.role });
  } catch (e) {
    return error(res);
  }
}



