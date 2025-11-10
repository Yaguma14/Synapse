import { Response } from 'express';

export function ok<T>(res: Response, data: T, message = 'Operación exitosa') {
  return res.json({ success: true, data, message });
}

export function created<T>(res: Response, data: T, message = 'Creado correctamente') {
  return res.status(201).json({ success: true, data, message });
}

export function error(res: Response, message = 'Error interno del servidor', code = 500) {
  return res.status(code).json({ success: false, message });
}



