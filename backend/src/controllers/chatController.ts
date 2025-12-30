import { Request, Response } from 'express';
import { error, ok, created } from '../utils/response';
import { prisma } from '../config/db';
import { sendMessageToAgent } from '../services/agentService';

// GET /chats - Listar todas las conversaciones del usuario
export async function getUserChats(req: Request, res: Response) {
  try {
    const userId = req.auth!.userId;
    const chats = await prisma.chat.findMany({
      where: { userId },
      include: { agent: true },
      orderBy: { updatedAt: 'desc' },
    });
    return ok(res, chats);
  } catch (e) {
    console.error('Error getting chats:', e);
    return error(res, 'Error al obtener chats');
  }
}

// POST /chats - Crear nueva conversación
export async function createChat(req: Request, res: Response) {
  try {
    const { agentId } = req.body;
    const userId = req.auth!.userId;
    
    if (!agentId) {
      return error(res, 'agentId es requerido', 400);
    }
    
    const chat = await prisma.chat.create({
      data: {
        userId,
        agentId: Number(agentId),
        title: 'Nueva conversación',
        messages: [],
      },
      include: { agent: true },
    });
    
    return created(res, chat, 'Conversación creada');
  } catch (e) {
    console.error('Error creating chat:', e);
    return error(res, 'Error al crear conversación');
  }
}

// GET /chats/:id - Obtener una conversación específica
export async function getChat(req: Request, res: Response) {
  try {
    const chatId = Number(req.params.id);
    const userId = req.auth!.userId;
    
    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId },
      include: { agent: true },
    });
    
    if (!chat) {
      return error(res, 'Conversación no encontrada', 404);
    }
    
    return ok(res, chat);
  } catch (e) {
    console.error('Error getting chat:', e);
    return error(res, 'Error al obtener conversación');
  }
}

// POST /chats/:id/messages - Enviar mensaje en una conversación
export async function sendMessage(req: Request, res: Response) {
  try {
    const chatId = Number(req.params.id);
    const { content } = req.body;
    const userId = req.auth!.userId;
    
    if (!content) {
      return error(res, 'content es requerido', 400);
    }
    
    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId },
      include: { agent: true },
    });
    
    if (!chat) {
      return error(res, 'Conversación no encontrada', 404);
    }
    
    const messages = (chat.messages as any[]) || [];
    
    // Mensaje del usuario
    const userMsg = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      createdAt: Date.now(),
    };
    
    // Llamar al agente (simulado o real)
    const agentResponse = await sendMessageToAgent(chat.agent.apiUrl, content);
    const assistantContent = agentResponse.text || agentResponse.response || `(${chat.agent.name}) → ${content}`;
    
    // Mensaje del asistente
    const assistantMsg = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: assistantContent,
      createdAt: Date.now() + 1,
    };
    
    const updatedMessages = [...messages, userMsg, assistantMsg];
    
    // Actualizar título si es el primer mensaje
    const newTitle = messages.length === 0 
      ? content.slice(0, 30) + (content.length > 30 ? '...' : '')
      : chat.title;
    
    const updated = await prisma.chat.update({
      where: { id: chatId },
      data: {
        messages: updatedMessages,
        title: newTitle,
      },
      include: { agent: true },
    });
    
    return ok(res, updated, 'Mensaje enviado');
  } catch (e) {
    console.error('Error sending message:', e);
    return error(res, 'Error al enviar mensaje');
  }
}

// DELETE /chats/:id - Eliminar conversación
export async function deleteChat(req: Request, res: Response) {
  try {
    const chatId = Number(req.params.id);
    const userId = req.auth!.userId;
    
    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId },
    });
    
    if (!chat) {
      return error(res, 'Conversación no encontrada', 404);
    }
    
    await prisma.chat.delete({
      where: { id: chatId },
    });
    
    return ok(res, null, 'Conversación eliminada');
  } catch (e) {
    console.error('Error deleting chat:', e);
    return error(res, 'Error al eliminar conversación');
  }
}

// GET /chats/all - Listar TODAS las conversaciones (solo admin)
export async function getAllChats(req: Request, res: Response) {
  try {
    const chats = await prisma.chat.findMany({
      include: { 
        agent: true,
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
    return ok(res, chats);
  } catch (e) {
    console.error('Error getting all chats:', e);
    return error(res, 'Error al obtener todas las conversaciones');
  }
}
