import { prisma } from '../config/db';
import axios from 'axios';

export async function listAgents() {
  return prisma.agent.findMany({ where: { active: true } });
}

export async function createAgent(data: { name: string; description?: string; icon?: string; color?: string; apiUrl?: string; active?: boolean; }) {
  return prisma.agent.create({ data });
}

export async function updateAgent(id: number, data: Partial<{ name: string; description?: string; icon?: string; color?: string; apiUrl?: string; active?: boolean; }>) {
  return prisma.agent.update({ where: { id }, data });
}

export async function deleteAgent(id: number) {
  return prisma.agent.delete({ where: { id } });
}

export async function getAgent(id: number) {
  return prisma.agent.findUnique({ where: { id } });
}

export async function sendMessageToAgent(agentUrl: string | null | undefined, prompt: string) {
  if (!agentUrl) {
    return { text: `Respuesta simulada: ${prompt}` };
  }
  try {
    const res = await axios.post(agentUrl, { prompt });
    return res.data;
  } catch (error) {
    return { text: 'Error al conectar con el agente.' };
  }
}



