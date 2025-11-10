import { prisma } from '../config/db';

export async function listChatsByUser(userId: number) {
  return prisma.chat.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
}

export async function appendChatMessage(userId: number, agentId: number, messages: unknown) {
  return prisma.chat.create({ data: { userId, agentId, messages } });
}



