import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AGENTS, type Agent } from '@/utils/agents';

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
  expiresAt: number | null; // timestamp de expiración de sesión
};

type ChatState = {
  auth: AuthState;
  agents: Agent[];
  activeAgentId: string;
  conversations: Conversation[];
  activeConversationId: string | null;
  // actions
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (email: string, _password: string) => boolean;
  checkSessionExpiration: () => void; // valida si la sesión expiró
  setActiveAgent: (agentId: string) => void;
  createConversation: (agentId: string) => string;
  setActiveConversation: (conversationId: string) => void;
  sendMessage: (content: string) => void;
  deleteConversation: (conversationId: string) => void;
  getAgentConversations: (agentId: string) => Conversation[];
};

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      auth: { isAuthenticated: false, role: null, email: null, expiresAt: null },
      agents: AGENTS,
      activeAgentId: AGENTS[0].id,
      conversations: [],
      activeConversationId: null,
      
      login: (email, password) => {
        const ADMIN_EMAIL = 'admin@ccb.gov.co';
        const ADMIN_PASSWORD = 'admin123';
        // Duración de sesión: 8 horas (en milisegundos)
        const SESSION_DURATION = 8 * 60 * 60 * 1000;
        const expiresAt = Date.now() + SESSION_DURATION;
        
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          set({ auth: { isAuthenticated: true, role: 'admin', email, expiresAt } });
          return true;
        }
        if (email !== ADMIN_EMAIL) {
          set({ auth: { isAuthenticated: true, role: 'user', email, expiresAt } });
          return true;
        }
        return false;
      },
      
      register: (email) => {
        const SESSION_DURATION = 8 * 60 * 60 * 1000;
        const expiresAt = Date.now() + SESSION_DURATION;
        set({ auth: { isAuthenticated: true, role: 'user', email, expiresAt } });
        return true;
      },
      
      logout: () => set({ auth: { isAuthenticated: false, role: null, email: null, expiresAt: null } }),
      
      checkSessionExpiration: () => {
        const { auth } = get();
        if (auth.isAuthenticated && auth.expiresAt && Date.now() > auth.expiresAt) {
          // Sesión expirada, hacer logout automático
          set({ auth: { isAuthenticated: false, role: null, email: null, expiresAt: null } });
        }
      },
      
      setActiveAgent: (agentId) => {
        set({ activeAgentId: agentId });
        // Auto-crear o seleccionar primera conversación del agente
        const agentConvs = get().conversations.filter(c => c.agentId === agentId);
        if (agentConvs.length === 0) {
          const newId = get().createConversation(agentId);
          set({ activeConversationId: newId });
        } else {
          set({ activeConversationId: agentConvs[0].id });
        }
      },
      
      createConversation: (agentId) => {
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
        set({ conversations: [...get().conversations, newConv], activeConversationId: id });
        return id;
      },
      
      setActiveConversation: (conversationId) => {
        const conv = get().conversations.find(c => c.id === conversationId);
        if (conv) {
          set({ activeConversationId: conversationId, activeAgentId: conv.agentId });
        }
      },
      
      sendMessage: (content) => {
        const { activeConversationId, conversations, agents, activeAgentId } = get();
        if (!activeConversationId) return;
        
        const userMsg: Message = {
          id: crypto.randomUUID(),
          role: 'user',
          content,
          createdAt: Date.now(),
        };
        
        const assistantMsg: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: `(${agents.find(a => a.id === activeAgentId)?.name}) → ${content}`,
          createdAt: Date.now() + 1,
        };
        
        const updated = conversations.map(c => {
          if (c.id === activeConversationId) {
            const newMessages = [...c.messages, userMsg, assistantMsg];
            const newTitle = c.messages.length === 0 ? content.slice(0, 30) + (content.length > 30 ? '...' : '') : c.title;
            return { ...c, messages: newMessages, title: newTitle, updatedAt: Date.now() };
          }
          return c;
        });
        
        set({ conversations: updated });
      },
      
      deleteConversation: (conversationId) => {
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
      },
      
      getAgentConversations: (agentId) => {
        return get().conversations.filter(c => c.agentId === agentId).sort((a, b) => b.updatedAt - a.updatedAt);
      },
    }),
    { 
      name: 'multi-agent-chat',
      // OPCIÓN 3: No persistir auth (útil para desarrollo)
      // Descomenta la siguiente línea para que siempre pida login al recargar:
      // partialize: (state) => ({ conversations: state.conversations, activeAgentId: state.activeAgentId, activeConversationId: state.activeConversationId, agents: state.agents }),
      
      // OPCIÓN 4: Persistir auth con expiración (para producción)
      // La sesión expira automáticamente después de 8 horas
      // Se valida en cada carga con checkSessionExpiration()
    }
  )
);



