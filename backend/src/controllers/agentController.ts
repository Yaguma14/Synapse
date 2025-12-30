import { Request, Response } from 'express';
import { created, error, ok } from '../utils/response';
import { createAgent, deleteAgent, listAgents, listAllAgents, updateAgent } from '../services/agentService';

export async function getAgents(req: Request, res: Response) {
  try {
    // Si el usuario es admin, devolver todos los agentes
    // Si es usuario normal, solo los activos
    const isAdmin = req.auth?.role === 'admin';
    const agents = isAdmin ? await listAllAgents() : await listAgents();
    return ok(res, agents);
  } catch {
    return error(res);
  }
}

export async function postAgent(req: Request, res: Response) {
  try {
    const agent = await createAgent(req.body);
    return created(res, agent);
  } catch {
    return error(res);
  }
}

export async function putAgent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const agent = await updateAgent(id, req.body);
    return ok(res, agent, 'Actualizado');
  } catch {
    return error(res);
  }
}

export async function removeAgent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const agent = await deleteAgent(id);
    return ok(res, agent, 'Eliminado');
  } catch {
    return error(res);
  }
}



