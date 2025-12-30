import { prisma } from '../config/db';
import axios from 'axios';

export async function listAgents() {
  return prisma.agent.findMany({ where: { active: true } });
}

export async function listAllAgents() {
  return prisma.agent.findMany({ orderBy: { id: 'asc' } });
}

export async function createAgent(data: {
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  apiUrl?: string;
  active?: boolean;
}) {
  return prisma.agent.create({ data });
}

export async function updateAgent(
  id: number,
  data: Partial<{
    name: string;
    description?: string;
    icon?: string;
    color?: string;
    apiUrl?: string;
    active?: boolean;
  }>
) {
  return prisma.agent.update({ where: { id }, data });
}

export async function deleteAgent(id: number) {
  return prisma.agent.delete({ where: { id } });
}

export async function getAgent(id: number) {
  return prisma.agent.findUnique({ where: { id } });
}

// ============================================
// INTEGRACIÓN CON AGENTES EXTERNOS
// ============================================

export async function sendMessageToAgent(
  agentUrl: string | null | undefined,
  prompt: string
) {
  // Si no hay URL, respuesta simulada
  if (!agentUrl) {
    return { text: `Respuesta simulada: ${prompt}` };
  }

  try {
    // Detectar si es el agente SQL de Cloud Run
    if (agentUrl.includes('agentsql1')) {
      return await sendToSQLAgent(agentUrl, prompt);
    }

    // Otros agentes genéricos
    const res = await axios.post(
      agentUrl,
      { prompt },
      {
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.SQL_AGENT_API_KEY && {
            Authorization: `Bearer ${process.env.SQL_AGENT_API_KEY}`,
          }),
        },
        timeout: 30000, // 30 segundos
      }
    );

    return res.data;
  } catch (error: any) {
    console.error('Error al conectar con agente:', error.message);
    return {
      text: 'Lo siento, hubo un error al procesar tu consulta.',
      error: error.message,
    };
  }
}

// Función específica para el agente SQL
async function sendToSQLAgent(baseUrl: string, message: string) {
  try {
    // Determinar endpoint según el tipo de consulta
    const endpoint = message.toLowerCase().includes('sql')
      ? '/response/sql'
      : '/response';

    console.log(`[SQL Agent] Enviando mensaje a ${baseUrl}${endpoint}`);

    const response = await axios.post(
      `${baseUrl}${endpoint}`,
      {
        message: message,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.SQL_AGENT_API_KEY && {
            Authorization: `Bearer ${process.env.SQL_AGENT_API_KEY}`,
          }),
        },
        timeout: 30000,
      }
    );

    console.log(`[SQL Agent] Respuesta recibida exitosamente`);

    // Extraer texto de la respuesta
    const text =
      response.data.response ||
      response.data.text ||
      response.data.message ||
      JSON.stringify(response.data);

    return {
      text,
      data: response.data,
      success: true,
    };
  } catch (error: any) {
    console.error('[SQL Agent] Error:', error.message);

    // Manejo de errores específicos
    if (error.code === 'ECONNABORTED') {
      return {
        text: 'El agente SQL tardó demasiado en responder. Por favor, intenta de nuevo.',
        success: false,
      };
    }

    if (error.response?.status === 429) {
      return {
        text: 'Demasiadas solicitudes al agente SQL. Por favor, espera un momento.',
        success: false,
      };
    }

    if (error.response?.status === 503) {
      return {
        text: 'El agente SQL no está disponible temporalmente. Por favor, intenta más tarde.',
        success: false,
      };
    }

    return {
      text: 'Lo siento, hubo un error al procesar tu consulta SQL.',
      error: error.message,
      success: false,
    };
  }
}



