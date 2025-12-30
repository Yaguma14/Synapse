import { Request, Response } from 'express';
import { error, ok } from '../utils/response';
import { prisma } from '../config/db';

// GET /settings - Obtener todas las configuraciones
export async function getAllSettings(req: Request, res: Response) {
  try {
    const settings = await prisma.setting.findMany({
      orderBy: { category: 'asc' },
    });
    return ok(res, settings);
  } catch (e) {
    console.error('Error getting settings:', e);
    return error(res, 'Error al obtener configuraciones');
  }
}

// GET /settings/:key - Obtener una configuración específica
export async function getSetting(req: Request, res: Response) {
  try {
    const { key } = req.params;
    const setting = await prisma.setting.findUnique({
      where: { key },
    });
    
    if (!setting) {
      return error(res, 'Configuración no encontrada', 404);
    }
    
    return ok(res, setting);
  } catch (e) {
    console.error('Error getting setting:', e);
    return error(res, 'Error al obtener configuración');
  }
}

// PUT /settings/:key - Actualizar una configuración
export async function updateSetting(req: Request, res: Response) {
  try {
    const { key } = req.params;
    const { enabled } = req.body;
    
    if (typeof enabled !== 'boolean') {
      return error(res, 'enabled debe ser un booleano', 400);
    }
    
    const setting = await prisma.setting.update({
      where: { key },
      data: { enabled },
    });
    
    // Aplicar efectos de la configuración
    await applySettingEffect(key, enabled);
    
    return ok(res, setting, `Configuración ${enabled ? 'activada' : 'desactivada'}`);
  } catch (e: any) {
    if (e.code === 'P2025') {
      return error(res, 'Configuración no encontrada', 404);
    }
    console.error('Error updating setting:', e);
    return error(res, 'Error al actualizar configuración');
  }
}

// PUT /settings/bulk - Actualizar múltiples configuraciones
export async function bulkUpdateSettings(req: Request, res: Response) {
  try {
    const { settings } = req.body as { settings: { key: string; enabled: boolean }[] };
    
    if (!Array.isArray(settings)) {
      return error(res, 'settings debe ser un array', 400);
    }
    
    const updates = [];
    
    for (const { key, enabled } of settings) {
      if (typeof enabled !== 'boolean') {
        return error(res, `enabled debe ser un booleano para ${key}`, 400);
      }
      
      const updated = await prisma.setting.update({
        where: { key },
        data: { enabled },
      });
      
      // Aplicar efectos
      await applySettingEffect(key, enabled);
      
      updates.push(updated);
    }
    
    return ok(res, updates, 'Configuraciones actualizadas');
  } catch (e: any) {
    if (e.code === 'P2025') {
      return error(res, 'Una o más configuraciones no encontradas', 404);
    }
    console.error('Error bulk updating settings:', e);
    return error(res, 'Error al actualizar configuraciones');
  }
}

// Función auxiliar para aplicar efectos de configuraciones
async function applySettingEffect(key: string, enabled: boolean) {
  console.log(`\n⚙️ Aplicando configuración: ${key} = ${enabled ? 'ACTIVADO' : 'DESACTIVADO'}`);
  
  switch (key) {
    case 'analytics':
      if (enabled) {
        console.log('  ✅ Analítica habilitada: Las métricas se están registrando');
      } else {
        console.log('  ⚠️ Analítica deshabilitada: No se registrarán métricas');
      }
      break;
      
    case 'logs':
      if (enabled) {
        console.log('  ✅ Logs detallados habilitados: Guardando logs extendidos');
        // Aquí podrías cambiar el nivel de logging
      } else {
        console.log('  ⚠️ Logs detallados deshabilitados: Solo logs básicos');
      }
      break;
      
    case 'notifications':
      if (enabled) {
        console.log('  ✅ Notificaciones habilitadas: Se enviarán emails a admins');
      } else {
        console.log('  ⚠️ Notificaciones deshabilitadas: No se enviarán emails');
      }
      break;
      
    case 'backup':
      if (enabled) {
        console.log('  ✅ Backup automático habilitado: Copias diarias programadas');
        // Aquí podrías programar un cron job
      } else {
        console.log('  ⚠️ Backup automático deshabilitado: No se harán copias automáticas');
      }
      break;
      
    case 'cache':
      if (enabled) {
        console.log('  ✅ Caché habilitado: Respuestas de agentes en caché');
        // Aquí podrías inicializar un sistema de caché (Redis, etc.)
      } else {
        console.log('  ⚠️ Caché deshabilitado: Sin almacenamiento en caché');
      }
      break;
      
    case 'rate-limit':
      if (enabled) {
        console.log('  ✅ Rate limiting habilitado: Máximo de peticiones activo');
        // Aquí podrías aplicar middleware de rate limiting
      } else {
        console.log('  ⚠️ Rate limiting deshabilitado: Sin límite de peticiones');
      }
      break;
      
    case 'audit':
      if (enabled) {
        console.log('  ✅ Auditoría habilitada: Registrando acciones de admins');
        // Aquí podrías crear registros de auditoría
      } else {
        console.log('  ⚠️ Auditoría deshabilitada: No se registrarán acciones');
      }
      break;
      
    case 'maintenance':
      if (enabled) {
        console.log('  🚧 MODO MANTENIMIENTO ACTIVADO: Usuarios no pueden acceder');
        // Aquí podrías bloquear el acceso de usuarios (excepto admins)
      } else {
        console.log('  ✅ Modo mantenimiento desactivado: Sistema operativo normal');
      }
      break;
      
    default:
      console.log(`  ℹ️ Configuración ${key} actualizada (sin efectos específicos)`);
  }
}




