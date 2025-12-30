import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AGENTS, type Agent } from '@/utils/agents';
import { authAPI, agentsAPI, chatsAPI, setAuthToken, clearAuthToken } from '@/services/api';

export type Role = 'user' | 'admin';

export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: number;
};

export type Conversation = {
  id: string;
  agentId: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
};

type AuthState = {
  isAuthenticated: boolean;
  role: Role | null;
  email: string | null;
  expiresAt: number | null;
};

type ChatState = {
  auth: AuthState;
  agents: Agent[];
  activeAgentId: string;
  conversations: Conversation[];
  activeConversationId: string | null;
  isLoading: boolean;
  // actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string) => Promise<boolean>;
  checkSessionExpiration: () => void;
  loadAgents: () => Promise<void>;
  loadConversations: () => Promise<void>;
  setActiveAgent: (agentId: string) => void;
  createConversation: (agentId: string) => Promise<string>;
  setActiveConversation: (conversationId: string) => void;
  sendMessage: (content: string) => Promise<void>;
  deleteConversation: (conversationId: string) => Promise<void>;
  getAgentConversations: (agentId: string) => Conversation[];
};

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      auth: { isAuthenticated: false, role: null, email: null, expiresAt: null },
      agents: AGENTS, // Inicialmente usa los locales, luego carga del backend
      activeAgentId: AGENTS[0]?.id || '',
      conversations: [],
      activeConversationId: null,
      isLoading: false,
      
      // ============================================
      // AUTENTICACIÓN
      // ============================================
      
      login: async (email, password) => {
        try {
          set({ isLoading: true });
          const response = await authAPI.login(email, password);
          
          const SESSION_DURATION = 8 * 60 * 60 * 1000;
          const expiresAt = Date.now() + SESSION_DURATION;
          
          set({ 
            auth: { 
              isAuthenticated: true,
              role: response.data.user.role as Role,
              email: response.data.user.email,
              expiresAt
            },
            isLoading: false
          });
          
          // Cargar agentes después del login
          await get().loadAgents();
          
          return true;
        } catch (error) {
          console.error('Login error:', error);
          set({ isLoading: false });
          return false;
        }
      },
      
      register: async (email, password) => {
        try {
          set({ isLoading: true });
          const response = await authAPI.register(email, password);
          
          const SESSION_DURATION = 8 * 60 * 60 * 1000;
          const expiresAt = Date.now() + SESSION_DURATION;
          
          set({ 
            auth: { 
              isAuthenticated: true,
              role: 'user',
              email: response.data.email,
              expiresAt
            },
            isLoading: false
          });
          
          await get().loadAgents();
          
          return true;
        } catch (error) {
          console.error('Register error:', error);
          set({ isLoading: false });
          return false;
        }
      },
      
      logout: () => {
        clearAuthToken();
        set({ 
          auth: { isAuthenticated: false, role: null, email: null, expiresAt: null },
          conversations: [],
          activeConversationId: null
        });
      },
      
      checkSessionExpiration: () => {
        const { auth } = get();
        if (auth.isAuthenticated && auth.expiresAt && Date.now() > auth.expiresAt) {
          get().logout();
        }
      },
      
      // ============================================
      // AGENTES
      // ============================================
      
      loadAgents: async () => {
        try {
          const response = await agentsAPI.list();
          const backendAgents = response.data.map((agent: any) => ({
            id: String(agent.id),
            name: agent.name,
            icon: agent.icon || '🤖',
            color: agent.color || '#6B7280',
            description: agent.description || '',
            active: agent.active !== false, // Mapear el estado activo
          }));
          
          set({ agents: backendAgents });
          
          // Si no hay agente activo, seleccionar el primero activo
          if (!get().activeAgentId && backendAgents.length > 0) {
            const firstActive = backendAgents.find(a => a.active) || backendAgents[0];
            set({ activeAgentId: firstActive.id });
          }
        } catch (error) {
          console.error('Error loading agents:', error);
          // Si falla, mantener los agentes locales
        }
      },
      
      // ============================================
      // CONVERSACIONES
      // ============================================
      
      loadConversations: async () => {
        try {
          const response = await chatsAPI.list();
          const backendConvs = response.data.map((chat: any) => ({
            id: String(chat.id),
            agentId: String(chat.agentId),
            title: chat.title,
            messages: chat.messages || [],
            createdAt: new Date(chat.createdAt).getTime(),
            updatedAt: new Date(chat.updatedAt).getTime(),
          }));
          
          set({ conversations: backendConvs });
        } catch (error) {
          console.error('Error loading conversations:', error);
        }
      },
      
      setActiveAgent: (agentId) => {
        set({ activeAgentId: agentId });
        
        // Auto-crear o seleccionar primera conversación del agente
        const agentConvs = get().conversations.filter(c => c.agentId === agentId);
        if (agentConvs.length === 0) {
          // Crear conversación automáticamente
          get().createConversation(agentId);
        } else {
          set({ activeConversationId: agentConvs[0].id });
        }
      },
      
      createConversation: async (agentId) => {
        try {
          set({ isLoading: true });
          const response = await chatsAPI.create(Number(agentId));
          
          const newConv: Conversation = {
            id: String(response.data.id),
            agentId,
            title: response.data.title || 'Nueva conversación',
            messages: response.data.messages || [],
            createdAt: new Date(response.data.createdAt).getTime(),
            updatedAt: new Date(response.data.updatedAt).getTime(),
          };
          
          set({ 
            conversations: [...get().conversations, newConv],
            activeConversationId: newConv.id,
            isLoading: false
          });
          
          return newConv.id;
        } catch (error) {
          console.error('Error creating conversation:', error);
          set({ isLoading: false });
          
          // Fallback: crear conversación local
          const id = crypto.randomUUID();
          const now = Date.now();
          const newConv: Conversation = {
            id,
            agentId,
            title: 'Nueva conversación',
            messages: [],
            createdAt: now,
            updatedAt: now,
          };
          set({ 
            conversations: [...get().conversations, newConv],
            activeConversationId: id
          });
          return id;
        }
      },
      
      setActiveConversation: (conversationId) => {
        const conv = get().conversations.find(c => c.id === conversationId);
        if (conv) {
          set({ activeConversationId: conversationId, activeAgentId: conv.agentId });
        }
      },
      
      sendMessage: async (content) => {
        const { activeConversationId, conversations, agents, activeAgentId } = get();
        if (!activeConversationId) return;
        
        // Agregar mensaje del usuario inmediatamente (optimistic update)
        const userMsg: Message = {
          id: crypto.randomUUID(),
          role: 'user',
          content,
          createdAt: Date.now(),
        };
        
        const tempUpdated = conversations.map(c => {
          if (c.id === activeConversationId) {
            return { ...c, messages: [...c.messages, userMsg], updatedAt: Date.now() };
          }
          return c;
        });
        
        set({ conversations: tempUpdated, isLoading: true });
        
        try {
          // Enviar al backend
          const response = await chatsAPI.sendMessage(Number(activeConversationId), content);
          
          // Actualizar con la respuesta del backend
          const updated = conversations.map(c => {
            if (c.id === activeConversationId) {
              return {
                ...c,
                messages: response.data.messages || c.messages,
                title: response.data.title || c.title,
                updatedAt: new Date(response.data.updatedAt).getTime(),
              };
            }
            return c;
          });
          
          set({ conversations: updated, isLoading: false });
        } catch (error) {
          console.error('Error sending message:', error);
          
          // Fallback: agregar respuesta simulada
          const assistantMsg: Message = {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: `Lo siento, hubo un error al enviar el mensaje. Por favor, intenta de nuevo.`,
            createdAt: Date.now() + 1,
          };
          
          const fallbackUpdated = conversations.map(c => {
            if (c.id === activeConversationId) {
              return { ...c, messages: [...c.messages, userMsg, assistantMsg], updatedAt: Date.now() };
            }
            return c;
          });
          
          set({ conversations: fallbackUpdated, isLoading: false });
        }
      },
      
      deleteConversation: async (conversationId) => {
        try {
          await chatsAPI.delete(Number(conversationId));
          
          const filtered = get().conversations.filter(c => c.id !== conversationId);
          const { activeConversationId, activeAgentId } = get();
          
          if (activeConversationId === conversationId) {
            const agentConvs = filtered.filter(c => c.agentId === activeAgentId);
            set({ 
              conversations: filtered, 
              activeConversationId: agentConvs[0]?.id ?? null 
            });
          } else {
            set({ conversations: filtered });
          }
        } catch (error) {
          console.error('Error deleting conversation:', error);
        }
      },
      
      getAgentConversations: (agentId) => {
        return get().conversations.filter(c => c.agentId === agentId).sort((a, b) => b.updatedAt - a.updatedAt);
      },
    }),
    { 
      name: 'multi-agent-chat',
      // Persistir todo excepto isLoading
      partialize: (state) => ({
        auth: state.auth,
        agents: state.agents,
        activeAgentId: state.activeAgentId,
        conversations: state.conversations,
        activeConversationId: state.activeConversationId,
      }),
    }
  )
);
