import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/db';
import { error } from '../utils/response';

/**
 * Middleware que verifica si el sistema está en modo mantenimiento
 * Bloquea el acceso a usuarios normales, pero permite a los admins
 */
export async function checkMaintenance(req: Request, res: Response, next: NextFunction) {
  try {
    // Obtener configuración de mantenimiento
    const maintenanceSetting = await prisma.setting.findUnique({
      where: { key: 'maintenance' },
    });

    // Si el modo mantenimiento está desactivado, permitir acceso
    if (!maintenanceSetting || !maintenanceSetting.enabled) {
      return next();
    }

    // Si está en mantenimiento, verificar si el usuario es admin
    const auth = req.auth;

    // Si no hay auth (usuario no autenticado) o no es admin, bloquear
    if (!auth || auth.role !== 'admin') {
      return error(
        res,
        '🚧 Sistema en mantenimiento. Por favor, intente más tarde.',
        503
      );
    }

    // Si es admin, permitir acceso
    next();
  } catch (e) {
    console.error('Error checking maintenance mode:', e);
    // En caso de error, permitir acceso (fail-open)
    next();
  }
}




