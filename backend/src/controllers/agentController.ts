import { Request, Response } from 'express';
import { created, error, ok } from '../utils/response';
import { createAgent, deleteAgent, listAgents, updateAgent } from '../services/agentService';

export async function getAgents(_req: Request, res: Response) {
  try {
    const agents = await listAgents();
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



