const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

let authToken: string | null = null;

export function setAuthToken(token: string) {
  authToken = token;
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
}

export function clearAuthToken() {
  authToken = null;
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
}

export function getAuthToken(): string | null {
  if (authToken) return authToken;
  if (typeof window !== 'undefined') {
    authToken = localStorage.getItem('auth_token');
  }
  return authToken;
}

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    // Si es 503 (mantenimiento), redirigir a página de mantenimiento
    if (response.status === 503) {
      if (typeof window !== 'undefined') {
        window.location.href = '/maintenance';
      }
    }
    throw new Error(data.message || 'Error en la petición');
  }

  return data;
}

// ============================================
// AUTH API
// ============================================

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await fetchAPI('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (response.data?.token) {
      setAuthToken(response.data.token);
    }
    return response;
  },

  register: async (email: string, password: string) => {
    const response = await fetchAPI('/users/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (response.data?.token) {
      setAuthToken(response.data.token);
    }
    return response;
  },

  me: () => fetchAPI('/users/me'),

  logout: () => {
    clearAuthToken();
  },
};

// ============================================
// AGENTS API
// ============================================

export const agentsAPI = {
  list: () => fetchAPI('/agents'),

  create: (data: {
    name: string;
    description?: string;
    icon?: string;
    color?: string;
    apiUrl?: string;
    active?: boolean;
  }) =>
    fetchAPI('/agents', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (
    id: number,
    data: {
      name?: string;
      description?: string;
      icon?: string;
      color?: string;
      apiUrl?: string;
      active?: boolean;
    }
  ) =>
    fetchAPI(`/agents/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    fetchAPI(`/agents/${id}`, {
      method: 'DELETE',
    }),
};

// ============================================
// CHATS API
// ============================================

export const chatsAPI = {
  list: () => fetchAPI('/chats'),

  create: (agentId: number) =>
    fetchAPI('/chats', {
      method: 'POST',
      body: JSON.stringify({ agentId }),
    }),

  get: (id: number) => fetchAPI(`/chats/${id}`),

  sendMessage: (id: number, content: string) =>
    fetchAPI(`/chats/${id}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    }),

  delete: (id: number) =>
    fetchAPI(`/chats/${id}`, {
      method: 'DELETE',
    }),
};

// ============================================
// USERS API (Admin)
// ============================================

export const usersAPI = {
  list: () => fetchAPI('/users/list'),
  stats: () => fetchAPI('/users/stats'),
};

