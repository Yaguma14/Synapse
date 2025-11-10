import { Request, Response } from 'express';
import { error, ok, created } from '../utils/response';
import { appendChatMessage, listChatsByUser } from '../services/chatService';
import { getAgent, sendMessageToAgent } from '../services/agentService';

export async function getUserChats(req: Request, res: Response) {
  try {
    const userId = Number(req.params.userId);
    if (!req.auth || req.auth.userId !== userId) return error(res, 'Prohibido', 403);
    const chats = await listChatsByUser(userId);
    return ok(res, chats);
  } catch {
    return error(res);
  }
}

export async function postChat(req: Request, res: Response) {
  try {
    const { agentId, messages } = req.body as { agentId: number; messages: unknown };
    const userId = req.auth!.userId;
    const chat = await appendChatMessage(userId, agentId, messages);
    return created(res, chat);
  } catch {
    return error(res);
  }
}

export async function agentRespond(req: Request, res: Response) {
  try {
    const { agentId } = req.params;
    const { message } = req.body as { message: string };
    const userId = req.auth!.userId;
    const id = Number(agentId);
    const agent = await getAgent(id);
    if (!agent) return error(res, 'Agente no encontrado', 404);

    const response = await sendMessageToAgent(agent.apiUrl, message);
    const messages = [
      { sender: 'user', text: message, at: new Date().toISOString() },
      { sender: 'agent', text: response.text ?? response.response ?? String(response), at: new Date().toISOString() },
    ];
    const chat = await appendChatMessage(userId, id, messages);
    return ok(res, { response, chat }, 'Respondido');
  } catch {
    return error(res);
  }
}



