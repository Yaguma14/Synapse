import { agentsAPI, usersAPI } from './api';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Función para obtener token de autenticación
function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
}

// Función auxiliar para hacer fetch con autenticación
async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  const token = getAuthToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error en la petición');
  }

  return data;
}

// Obtener estadísticas del sistema
export const adminAPI = {
  // Obtener estadísticas generales (ahora desde el backend)
  getStats: async () => {
    try {
      const response = await usersAPI.stats();
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Error getting stats:', error);
      return {
        success: false,
        data: {
          totalUsers: 0,
          totalAgents: 0,
          totalChats: 0,
          activeToday: 0,
          weeklyActivity: [],
        },
      };
    }
  },

  // Obtener todos los usuarios (ahora desde el backend)
  getUsers: async () => {
    try {
      const response = await usersAPI.list();
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Error getting users:', error);
      return {
        success: false,
        data: [],
      };
    }
  },

  // Obtener todos los agentes (incluyendo inactivos)
  getAgents: async () => {
    try {
      const response = await fetchWithAuth('/agents?includeInactive=true');
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Error getting agents:', error);
      return {
        success: false,
        data: [],
      };
    }
  },

  // Obtener todos los chats
  getChats: async () => {
    try {
      const response = await fetchWithAuth('/chats/all');
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Error getting chats:', error);
      return {
        success: false,
        data: [],
      };
    }
  },

  // Crear agente
  createAgent: async (data: any) => {
    return agentsAPI.create(data);
  },

  // Actualizar agente
  updateAgent: async (id: number, data: any) => {
    return agentsAPI.update(id, data);
  },

  // Eliminar agente
  deleteAgent: async (id: number) => {
    return agentsAPI.delete(id);
  },

  // Obtener todas las configuraciones
  getSettings: async () => {
    try {
      const response = await fetchWithAuth('/settings');
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        success: false,
        data: [],
      };
    }
  },

  // Actualizar una configuración
  updateSetting: async (key: string, enabled: boolean) => {
    try {
      const response = await fetchWithAuth(`/settings/${key}`, {
        method: 'PUT',
        body: JSON.stringify({ enabled }),
      });
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Error updating setting:', error);
      return {
        success: false,
        data: null,
      };
    }
  },

  // Actualizar múltiples configuraciones
  bulkUpdateSettings: async (settings: { key: string; enabled: boolean }[]) => {
    try {
      const response = await fetchWithAuth('/settings/bulk/update', {
        method: 'PUT',
        body: JSON.stringify({ settings }),
      });
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Error bulk updating settings:', error);
      return {
        success: false,
        data: [],
      };
    }
  },
};

