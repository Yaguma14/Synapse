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

// GET /users - Listar todos los usuarios (solo admin)
export async function getAllUsers(req: Request, res: Response) {
  try {
    const { prisma } = await import('../config/db');
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        _count: {
          select: {
            chats: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Formatear respuesta
    const formattedUsers = users.map((user: any) => ({
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      totalChats: user._count.chats,
    }));

    return ok(res, formattedUsers);
  } catch (e) {
    console.error('Error getting all users:', e);
    return error(res, 'Error al obtener usuarios');
  }
}

// GET /users/stats - Estadísticas del sistema (solo admin)
export async function getStats(req: Request, res: Response) {
  try {
    const { prisma } = await import('../config/db');

    // Obtener conteos
    const [totalUsers, totalAgents, totalChats] = await Promise.all([
      prisma.user.count(),
      prisma.agent.count(),
      prisma.chat.count(),
    ]);

    // Obtener chats activos hoy
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const activeToday = await prisma.chat.count({
      where: {
        updatedAt: {
          gte: today,
          lt: tomorrow,
        },
      },
    });

    // Obtener actividad semanal (últimos 7 días)
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const weeklyChats = await prisma.chat.findMany({
      where: {
        createdAt: {
          gte: weekAgo,
        },
      },
      select: {
        createdAt: true,
      },
    });

    // Agrupar por día de la semana
    const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const weekData = days.map((name, index) => ({
      name,
      chats: weeklyChats.filter((chat: any) => {
        const chatDay = new Date(chat.createdAt).getDay();
        return chatDay === index;
      }).length,
    }));

    return ok(res, {
      totalUsers,
      totalAgents,
      totalChats,
      activeToday,
      weeklyActivity: weekData,
    });
  } catch (e) {
    console.error('Error getting stats:', e);
    return error(res, 'Error al obtener estadísticas');
  }
}



