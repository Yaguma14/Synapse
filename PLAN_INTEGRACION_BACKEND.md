# 🚀 PLAN COMPLETO: INTEGRACIÓN FRONTEND ↔ BACKEND
## Cámara de Comercio de Bogotá - Sistema Multi-Agente

---

## 📊 ESTADO ACTUAL DEL PROYECTO

### ✅ Backend (Completado al 70%)
**Ubicación:** `/backend`

**Estructura implementada:**
```
backend/
├── src/
│   ├── index.ts                 ✅ Servidor Express configurado
│   ├── config/
│   │   ├── db.ts               ✅ Prisma Client
│   │   └── jwt.ts              ✅ Funciones JWT
│   ├── controllers/
│   │   ├── userController.ts   ✅ Login, Register, Me
│   │   ├── agentController.ts  ✅ CRUD de agentes
│   │   └── chatController.ts   ⚠️ Parcial (necesita completar)
│   ├── routes/
│   │   ├── userRoutes.ts       ✅ /users/*
│   │   ├── agentRoutes.ts      ✅ /agents/*
│   │   └── chatRoutes.ts       ✅ /chats/*
│   ├── services/
│   │   ├── userService.ts      ✅ bcrypt + Prisma
│   │   ├── agentService.ts     ✅ CRUD agentes
│   │   └── chatService.ts      ✅ CRUD chats
│   ├── middleware/
│   │   └── authMiddleware.ts   ✅ requireAuth, requireAdmin
│   └── utils/
│       └── response.ts         ✅ Respuestas estandarizadas
├── prisma/
│   └── schema.prisma           ✅ Modelos: User, Agent, Chat
├── package.json                ✅ Dependencias instaladas
└── tsconfig.json               ✅ TypeScript configurado
```

**Tecnologías:**
- ✅ Node.js + Express
- ✅ TypeScript
- ✅ Prisma ORM
- ✅ JWT (jsonwebtoken)
- ✅ bcryptjs
- ✅ CORS habilitado

### ✅ Frontend (Completado al 90%)
**Ubicación:** `/src`

**Estructura implementada:**
```
src/
├── app/
│   ├── page.tsx                ✅ Redirección según auth
│   ├── login/page.tsx          ✅ Login/Register UI
│   ├── dashboard/page.tsx      ✅ Dashboard usuario
│   └── admin/                  ✅ Panel administrador completo
├── components/
│   ├── Navbar.tsx              ✅ Navbar usuario
│   ├── Sidebar.tsx             ✅ Sidebar agentes
│   ├── ChatWindow.tsx          ✅ Ventana de chat
│   ├── ChatHistory.tsx         ✅ Historial conversaciones
│   └── admin/                  ✅ Componentes admin
├── store/
│   └── useChatStore.ts         ✅ Zustand (local, sin API)
└── utils/
    ├── agents.ts               ✅ Mock data agentes
    └── cn.ts                   ✅ Utilidad TailwindCSS
```

**Tecnologías:**
- ✅ Next.js 14
- ✅ React + TypeScript
- ✅ TailwindCSS + shadcn/ui
- ✅ Zustand (estado global)
- ✅ Framer Motion
- ✅ Lucide Icons

### ❌ FALTANTE (Integración 0%)
- ❌ Archivo `.env` en backend
- ❌ Base de datos inicializada
- ❌ Seed de datos (admin + agentes)
- ❌ Cliente API en frontend (`src/lib/api.ts`)
- ❌ Conexión Zustand ↔ API
- ❌ Autenticación JWT en frontend
- ❌ Sincronización de conversaciones con DB
- ❌ Panel admin conectado a API real

---

## 🎯 FASE 1: CONFIGURACIÓN INICIAL DEL BACKEND

### 1.1 Crear archivo `.env` en `/backend`

**Archivo:** `backend/.env`

```env
# ============================================
# BASE DE DATOS
# ============================================

# Para desarrollo (SQLite)
DATABASE_PROVIDER="sqlite"
DATABASE_URL="file:./dev.db"

# Para producción (PostgreSQL) - Descomentar cuando sea necesario:
# DATABASE_PROVIDER="postgresql"
# DATABASE_URL="postgresql://user:password@localhost:5432/ccb_agents"

# ============================================
# SEGURIDAD - JWT
# ============================================

# ⚠️ CAMBIAR EN PRODUCCIÓN
JWT_SECRET="ccb-super-secret-key-2025-cambiar-en-produccion"

# ============================================
# SERVIDOR
# ============================================

PORT=5000
NODE_ENV="development"

# ============================================
# CORS - FRONTEND
# ============================================

FRONTEND_ORIGIN="http://localhost:3000"
```

### 1.2 Inicializar Base de Datos

**Comandos a ejecutar:**

```bash
# Navegar a la carpeta backend
cd backend

# Instalar dependencias (si no está hecho)
npm install

# Generar cliente Prisma
npx prisma generate

# Crear migración inicial
npx prisma migrate dev --name init

# Verificar que se creó el archivo dev.db
```

**Resultado esperado:**
- ✅ Archivo `backend/dev.db` creado
- ✅ Tablas `User`, `Agent`, `Chat` creadas
- ✅ Cliente Prisma generado en `node_modules/@prisma/client`

### 1.3 Crear Seed de Datos Iniciales

**Archivo:** `backend/prisma/seed.ts`

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  // ============================================
  // 1. CREAR USUARIO ADMINISTRADOR
  // ============================================
  const adminHash = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@ccb.gov.co' },
    update: {},
    create: {
      email: 'admin@ccb.gov.co',
      password: adminHash,
      role: 'admin',
    },
  });
  console.log('✅ Admin creado:', admin.email);

  // ============================================
  // 2. CREAR USUARIO DE PRUEBA
  // ============================================
  const userHash = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'usuario@ccb.gov.co' },
    update: {},
    create: {
      email: 'usuario@ccb.gov.co',
      password: userHash,
      role: 'user',
    },
  });
  console.log('✅ Usuario de prueba creado:', user.email);

  // ============================================
  // 3. CREAR AGENTES INICIALES
  // ============================================
  const agents = [
    {
      name: 'GPT-5',
      description: 'Modelo general de propósito amplio.',
      icon: '🧠',
      color: '#10A37F',
      apiUrl: null,
      active: true,
    },
    {
      name: 'Claude 4',
      description: 'Agente de razonamiento y redacción.',
      icon: '💬',
      color: '#EAB308',
      apiUrl: null,
      active: true,
    },
    {
      name: 'Grok Code',
      description: 'Especialista en programación y debugging.',
      icon: '⚙️',
      color: '#8B5CF6',
      apiUrl: null,
      active: true,
    },
    {
      name: 'DataAgent',
      description: 'Analista de datos y visualización.',
      icon: '📊',
      color: '#06B6D4',
      apiUrl: null,
      active: true,
    },
  ];

  for (const agentData of agents) {
    const agent = await prisma.agent.upsert({
      where: { id: agents.indexOf(agentData) + 1 },
      update: {},
      create: agentData,
    });
    console.log(`✅ Agente creado: ${agent.name}`);
  }

  console.log('\n🎉 Seed completado exitosamente!');
  console.log('\n📋 Credenciales de acceso:');
  console.log('   Admin:   admin@ccb.gov.co / admin123');
  console.log('   Usuario: usuario@ccb.gov.co / user123');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

**Actualizar `backend/package.json`:**

```json
{
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc -p tsconfig.json",
    "start": "node dist/index.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "seed": "tsx prisma/seed.ts"
  }
}
```

**Ejecutar seed:**

```bash
npm run seed
```

**Resultado esperado:**
```
🌱 Iniciando seed...
✅ Admin creado: admin@ccb.gov.co
✅ Usuario de prueba creado: usuario@ccb.gov.co
✅ Agente creado: GPT-5
✅ Agente creado: Claude 4
✅ Agente creado: Grok Code
✅ Agente creado: DataAgent

🎉 Seed completado exitosamente!

📋 Credenciales de acceso:
   Admin:   admin@ccb.gov.co / admin123
   Usuario: usuario@ccb.gov.co / user123
```

---

## 🎯 FASE 2: COMPLETAR BACKEND FALTANTE

### 2.1 Actualizar Modelo de Chat en Prisma

**Problema:** El modelo actual no tiene campo `updatedAt` para ordenar conversaciones.

**Archivo:** `backend/prisma/schema.prisma`

```prisma
model Chat {
  id        Int      @id @default(autoincrement())
  user      User     @relation(fields: [userId], references: [id])
  userId    Int
  agent     Agent    @relation(fields: [agentId], references: [id])
  agentId   Int
  title     String   @default("Nueva conversación")
  messages  Json     // Array de { id, role, content, createdAt }
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt  // ⬅️ AGREGAR ESTA LÍNEA
}
```

**Ejecutar migración:**

```bash
cd backend
npx prisma migrate dev --name add_updated_at_to_chat
```

### 2.2 Completar Controlador de Chat

**Archivo:** `backend/src/controllers/chatController.ts`

```typescript
import { Request, Response } from 'express';
import { ok, created, error } from '../utils/response';
import { prisma } from '../config/db';

// ============================================
// GET /chats - Obtener todos los chats del usuario
// ============================================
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
    return error(res, 'Error al obtener conversaciones');
  }
}

// ============================================
// POST /chats - Crear nueva conversación
// ============================================
export async function createChat(req: Request, res: Response) {
  try {
    const userId = req.auth!.userId;
    const { agentId, title } = req.body;
    
    if (!agentId) {
      return error(res, 'agentId es requerido', 400);
    }
    
    const chat = await prisma.chat.create({
      data: {
        userId,
        agentId: Number(agentId),
        title: title || 'Nueva conversación',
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

// ============================================
// POST /chats/:id/messages - Enviar mensaje
// ============================================
export async function sendMessage(req: Request, res: Response) {
  try {
    const chatId = Number(req.params.id);
    const { content } = req.body;
    const userId = req.auth!.userId;
    
    if (!content) {
      return error(res, 'content es requerido', 400);
    }
    
    // Verificar que el chat pertenece al usuario
    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId },
      include: { agent: true },
    });
    
    if (!chat) {
      return error(res, 'Chat no encontrado', 404);
    }
    
    // Obtener mensajes actuales
    const messages = (chat.messages as any[]) || [];
    
    // Crear mensaje del usuario
    const userMsg = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      createdAt: Date.now(),
    };
    
    // Simular respuesta del agente
    // TODO: Aquí iría la integración real con APIs de IA
    const assistantMsg = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: `(${chat.agent.name}) → ${content}`,
      createdAt: Date.now() + 1,
    };
    
    // Agregar mensajes
    const updatedMessages = [...messages, userMsg, assistantMsg];
    
    // Actualizar título si es el primer mensaje
    const newTitle = messages.length === 0 
      ? content.slice(0, 30) + (content.length > 30 ? '...' : '')
      : chat.title;
    
    // Actualizar chat en DB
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

// ============================================
// DELETE /chats/:id - Eliminar conversación
// ============================================
export async function deleteChat(req: Request, res: Response) {
  try {
    const chatId = Number(req.params.id);
    const userId = req.auth!.userId;
    
    // Verificar que el chat pertenece al usuario
    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId },
    });
    
    if (!chat) {
      return error(res, 'Chat no encontrado', 404);
    }
    
    await prisma.chat.delete({
      where: { id: chatId },
    });
    
    return ok(res, { deleted: true }, 'Conversación eliminada');
  } catch (e) {
    console.error('Error deleting chat:', e);
    return error(res, 'Error al eliminar conversación');
  }
}

// ============================================
// GET /chats/:id - Obtener una conversación específica
// ============================================
export async function getChat(req: Request, res: Response) {
  try {
    const chatId = Number(req.params.id);
    const userId = req.auth!.userId;
    
    const chat = await prisma.chat.findFirst({
      where: { id: chatId, userId },
      include: { agent: true },
    });
    
    if (!chat) {
      return error(res, 'Chat no encontrado', 404);
    }
    
    return ok(res, chat);
  } catch (e) {
    console.error('Error getting chat:', e);
    return error(res, 'Error al obtener conversación');
  }
}
```

### 2.3 Actualizar Rutas de Chat

**Archivo:** `backend/src/routes/chatRoutes.ts`

```typescript
import { Router } from 'express';
import { 
  getUserChats, 
  createChat, 
  sendMessage, 
  deleteChat,
  getChat 
} from '../controllers/chatController';
import { requireAuth } from '../middleware/authMiddleware';

export const chatRouter = Router();

// Todas las rutas requieren autenticación
chatRouter.get('/', requireAuth, getUserChats);
chatRouter.get('/:id', requireAuth, getChat);
chatRouter.post('/', requireAuth, createChat);
chatRouter.post('/:id/messages', requireAuth, sendMessage);
chatRouter.delete('/:id', requireAuth, deleteChat);
```

### 2.4 Probar Backend con Postman/Thunder Client

**Endpoints a probar:**

1. **POST /users/register**
   ```json
   {
     "email": "test@ccb.gov.co",
     "password": "test123"
   }
   ```

2. **POST /users/login**
   ```json
   {
     "email": "admin@ccb.gov.co",
     "password": "admin123"
   }
   ```
   → Copiar el `token` de la respuesta

3. **GET /agents**
   - Headers: `Authorization: Bearer {token}`

4. **POST /chats**
   - Headers: `Authorization: Bearer {token}`
   ```json
   {
     "agentId": 1,
     "title": "Mi primera conversación"
   }
   ```

5. **POST /chats/1/messages**
   - Headers: `Authorization: Bearer {token}`
   ```json
   {
     "content": "Hola, ¿cómo estás?"
   }
   ```

---

## 🎯 FASE 3: CREAR CAPA DE API EN FRONTEND

### 3.1 Instalar Axios

```bash
npm install axios
```

### 3.2 Crear Cliente API

**Archivo:** `src/lib/api.ts`

```typescript
import axios, { AxiosError } from 'axios';

// ============================================
// CONFIGURACIÓN BASE
// ============================================

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Crear instancia de axios con configuración base
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============================================
// INTERCEPTORES
// ============================================

// Agregar token JWT a todas las peticiones
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Manejar errores 401 (token expirado/inválido)
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token inválido → limpiar y redirigir a login
      localStorage.removeItem('auth_token');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ============================================
// TIPOS
// ============================================

export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

export type LoginResponse = {
  token: string;
  user: {
    id: number;
    email: string;
    role: 'user' | 'admin';
  };
};

export type Agent = {
  id: number;
  name: string;
  description: string | null;
  icon: string | null;
  color: string | null;
  apiUrl: string | null;
  active: boolean;
};

export type Chat = {
  id: number;
  userId: number;
  agentId: number;
  title: string;
  messages: Array<{
    id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    createdAt: number;
  }>;
  createdAt: string;
  updatedAt: string;
  agent?: Agent;
};

// ============================================
// API - AUTENTICACIÓN
// ============================================

export const authAPI = {
  /**
   * Iniciar sesión
   */
  login: async (email: string, password: string) => {
    const response = await api.post<ApiResponse<LoginResponse>>('/users/login', {
      email,
      password,
    });
    return response.data;
  },

  /**
   * Registrar nuevo usuario
   */
  register: async (email: string, password: string) => {
    const response = await api.post<ApiResponse<{ id: number; email: string; role: string }>>(
      '/users/register',
      { email, password }
    );
    return response.data;
  },

  /**
   * Obtener información del usuario autenticado
   */
  me: async () => {
    const response = await api.get<ApiResponse<{ id: number; role: string }>>('/users/me');
    return response.data;
  },
};

// ============================================
// API - AGENTES
// ============================================

export const agentsAPI = {
  /**
   * Obtener todos los agentes
   */
  getAll: async () => {
    const response = await api.get<ApiResponse<Agent[]>>('/agents');
    return response.data;
  },

  /**
   * Crear nuevo agente (solo admin)
   */
  create: async (data: Partial<Agent>) => {
    const response = await api.post<ApiResponse<Agent>>('/agents', data);
    return response.data;
  },

  /**
   * Actualizar agente (solo admin)
   */
  update: async (id: number, data: Partial<Agent>) => {
    const response = await api.put<ApiResponse<Agent>>(`/agents/${id}`, data);
    return response.data;
  },

  /**
   * Eliminar agente (solo admin)
   */
  delete: async (id: number) => {
    const response = await api.delete<ApiResponse<{ deleted: boolean }>>(`/agents/${id}`);
    return response.data;
  },
};

// ============================================
// API - CHATS
// ============================================

export const chatsAPI = {
  /**
   * Obtener todas las conversaciones del usuario
   */
  getAll: async () => {
    const response = await api.get<ApiResponse<Chat[]>>('/chats');
    return response.data;
  },

  /**
   * Obtener una conversación específica
   */
  getOne: async (chatId: number) => {
    const response = await api.get<ApiResponse<Chat>>(`/chats/${chatId}`);
    return response.data;
  },

  /**
   * Crear nueva conversación
   */
  create: async (agentId: number, title?: string) => {
    const response = await api.post<ApiResponse<Chat>>('/chats', {
      agentId,
      title: title || 'Nueva conversación',
    });
    return response.data;
  },

  /**
   * Enviar mensaje en una conversación
   */
  sendMessage: async (chatId: number, content: string) => {
    const response = await api.post<ApiResponse<Chat>>(`/chats/${chatId}/messages`, {
      content,
    });
    return response.data;
  },

  /**
   * Eliminar conversación
   */
  delete: async (chatId: number) => {
    const response = await api.delete<ApiResponse<{ deleted: boolean }>>(`/chats/${chatId}`);
    return response.data;
  },
};

// ============================================
// UTILIDADES
// ============================================

/**
 * Guardar token JWT en localStorage
 */
export const saveAuthToken = (token: string) => {
  localStorage.setItem('auth_token', token);
};

/**
 * Obtener token JWT de localStorage
 */
export const getAuthToken = () => {
  return localStorage.getItem('auth_token');
};

/**
 * Eliminar token JWT de localStorage
 */
export const clearAuthToken = () => {
  localStorage.removeItem('auth_token');
};
```

### 3.3 Crear archivo `.env.local` en raíz del proyecto

**Archivo:** `.env.local`

```env
# URL del backend API
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**⚠️ IMPORTANTE:** Agregar `.env.local` a `.gitignore` si no está ya.

---

## 🎯 FASE 4: REFACTORIZAR ZUSTAND STORE

### 4.1 Backup del Store Actual

Antes de modificar, hacer backup:

```bash
cp src/store/useChatStore.ts src/store/useChatStore.backup.ts
```

### 4.2 Actualizar Store para Usar API

**Archivo:** `src/store/useChatStore.ts` (versión completa refactorizada)

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI, agentsAPI, chatsAPI, saveAuthToken, clearAuthToken } from '@/lib/api';

// ============================================
// TIPOS
// ============================================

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

export type Agent = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  active?: boolean;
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
  error: string | null;
  
  // Actions - Auth
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string) => Promise<boolean>;
  checkSessionExpiration: () => void;
  
  // Actions - Agents
  loadAgents: () => Promise<void>;
  setActiveAgent: (agentId: string) => void;
  
  // Actions - Conversations
  loadChats: () => Promise<void>;
  createConversation: (agentId: string) => Promise<string | null>;
  setActiveConversation: (conversationId: string) => void;
  sendMessage: (content: string) => Promise<void>;
  deleteConversation: (conversationId: string) => Promise<void>;
  getAgentConversations: (agentId: string) => Conversation[];
};

// ============================================
// STORE
// ============================================

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      // Estado inicial
      auth: { isAuthenticated: false, role: null, email: null, expiresAt: null },
      agents: [],
      activeAgentId: '',
      conversations: [],
      activeConversationId: null,
      isLoading: false,
      error: null,

      // ============================================
      // AUTH - Login
      // ============================================
      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authAPI.login(email, password);
          const { token, user } = response.data;

          // Guardar token
          saveAuthToken(token);

          // Calcular expiración (8 horas)
          const expiresAt = Date.now() + 8 * 60 * 60 * 1000;

          // Actualizar estado de auth
          set({
            auth: {
              isAuthenticated: true,
              role: user.role,
              email: user.email,
              expiresAt,
            },
            isLoading: false,
          });

          // Cargar agentes y chats
          await get().loadAgents();
          await get().loadChats();

          return true;
        } catch (error: any) {
          console.error('Login error:', error);
          set({
            error: error.response?.data?.message || 'Error al iniciar sesión',
            isLoading: false,
          });
          return false;
        }
      },

      // ============================================
      // AUTH - Register
      // ============================================
      register: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          await authAPI.register(email, password);
          // Después de registrar, hacer login automático
          return await get().login(email, password);
        } catch (error: any) {
          console.error('Register error:', error);
          set({
            error: error.response?.data?.message || 'Error al registrarse',
            isLoading: false,
          });
          return false;
        }
      },

      // ============================================
      // AUTH - Logout
      // ============================================
      logout: () => {
        clearAuthToken();
        set({
          auth: { isAuthenticated: false, role: null, email: null, expiresAt: null },
          conversations: [],
          activeConversationId: null,
        });
      },

      // ============================================
      // AUTH - Check Expiration
      // ============================================
      checkSessionExpiration: () => {
        const { auth } = get();
        if (auth.isAuthenticated && auth.expiresAt && Date.now() > auth.expiresAt) {
          console.log('Session expired, logging out...');
          get().logout();
        }
      },

      // ============================================
      // AGENTS - Load from API
      // ============================================
      loadAgents: async () => {
        try {
          const response = await agentsAPI.getAll();
          const apiAgents = response.data;

          // Convertir agentes de API a formato local
          const agents: Agent[] = apiAgents.map((a) => ({
            id: a.id.toString(),
            name: a.name,
            description: a.description || '',
            icon: a.icon || '🤖',
            color: a.color || '#6B7280',
            active: a.active,
          }));

          set({ agents });

          // Si no hay agente activo, seleccionar el primero
          if (!get().activeAgentId && agents.length > 0) {
            set({ activeAgentId: agents[0].id });
          }
        } catch (error) {
          console.error('Error loading agents:', error);
        }
      },

      // ============================================
      // AGENTS - Set Active
      // ============================================
      setActiveAgent: (agentId) => {
        set({ activeAgentId: agentId });

        // Seleccionar primera conversación del agente o crear una nueva
        const agentConvs = get().conversations.filter((c) => c.agentId === agentId);
        if (agentConvs.length === 0) {
          // Crear conversación automáticamente
          get().createConversation(agentId);
        } else {
          set({ activeConversationId: agentConvs[0].id });
        }
      },

      // ============================================
      // CHATS - Load from API
      // ============================================
      loadChats: async () => {
        try {
          const response = await chatsAPI.getAll();
          const apiChats = response.data;

          // Convertir chats de API a formato local
          const conversations: Conversation[] = apiChats.map((chat) => ({
            id: chat.id.toString(),
            agentId: chat.agentId.toString(),
            title: chat.title,
            messages: chat.messages,
            createdAt: new Date(chat.createdAt).getTime(),
            updatedAt: new Date(chat.updatedAt).getTime(),
          }));

          set({ conversations });
        } catch (error) {
          console.error('Error loading chats:', error);
        }
      },

      // ============================================
      // CHATS - Create Conversation
      // ============================================
      createConversation: async (agentId) => {
        try {
          const response = await chatsAPI.create(Number(agentId));
          const newChat = response.data;

          const conversation: Conversation = {
            id: newChat.id.toString(),
            agentId: newChat.agentId.toString(),
            title: newChat.title,
            messages: newChat.messages,
            createdAt: new Date(newChat.createdAt).getTime(),
            updatedAt: new Date(newChat.updatedAt).getTime(),
          };

          set({
            conversations: [...get().conversations, conversation],
            activeConversationId: conversation.id,
          });

          return conversation.id;
        } catch (error) {
          console.error('Error creating conversation:', error);
          return null;
        }
      },

      // ============================================
      // CHATS - Set Active Conversation
      // ============================================
      setActiveConversation: (conversationId) => {
        const conv = get().conversations.find((c) => c.id === conversationId);
        if (conv) {
          set({
            activeConversationId: conversationId,
            activeAgentId: conv.agentId,
          });
        }
      },

      // ============================================
      // CHATS - Send Message
      // ============================================
      sendMessage: async (content) => {
        const { activeConversationId } = get();
        if (!activeConversationId) return;

        try {
          const response = await chatsAPI.sendMessage(Number(activeConversationId), content);
          const updatedChat = response.data;

          // Actualizar conversación local con respuesta del backend
          set({
            conversations: get().conversations.map((c) =>
              c.id === activeConversationId
                ? {
                    ...c,
                    messages: updatedChat.messages,
                    title: updatedChat.title,
                    updatedAt: new Date(updatedChat.updatedAt).getTime(),
                  }
                : c
            ),
          });
        } catch (error) {
          console.error('Error sending message:', error);
          set({ error: 'Error al enviar mensaje' });
        }
      },

      // ============================================
      // CHATS - Delete Conversation
      // ============================================
      deleteConversation: async (conversationId) => {
        try {
          await chatsAPI.delete(Number(conversationId));

          const filtered = get().conversations.filter((c) => c.id !== conversationId);
          const { activeConversationId, activeAgentId } = get();

          if (activeConversationId === conversationId) {
            const agentConvs = filtered.filter((c) => c.agentId === activeAgentId);
            set({
              conversations: filtered,
              activeConversationId: agentConvs[0]?.id ?? null,
            });
          } else {
            set({ conversations: filtered });
          }
        } catch (error) {
          console.error('Error deleting conversation:', error);
        }
      },

      // ============================================
      // CHATS - Get Agent Conversations
      // ============================================
      getAgentConversations: (agentId) => {
        return get()
          .conversations.filter((c) => c.agentId === agentId)
          .sort((a, b) => b.updatedAt - a.updatedAt);
      },
    }),
    {
      name: 'multi-agent-chat',
      // NO persistir auth (siempre pedir login)
      // Descomentar la siguiente línea para desarrollo:
      // partialize: (state) => ({
      //   conversations: state.conversations,
      //   activeAgentId: state.activeAgentId,
      //   activeConversationId: state.activeConversationId,
      //   agents: state.agents,
      // }),
    }
  )
);
```

---

## 🎯 FASE 5: TESTING Y VALIDACIÓN

### 5.1 Checklist de Testing

**Backend:**
- [ ] Servidor corriendo en `http://localhost:5000`
- [ ] Base de datos creada (`dev.db` existe)
- [ ] Seed ejecutado (admin + agentes creados)
- [ ] Endpoint `/health` responde `{"ok": true}`
- [ ] Login con admin funciona (devuelve token)
- [ ] GET `/agents` devuelve 4 agentes
- [ ] POST `/chats` crea conversación
- [ ] POST `/chats/:id/messages` envía mensaje

**Frontend:**
- [ ] Servidor corriendo en `http://localhost:3000`
- [ ] Archivo `src/lib/api.ts` creado
- [ ] Archivo `.env.local` creado con `NEXT_PUBLIC_API_URL`
- [ ] Store refactorizado (`useChatStore.ts`)
- [ ] Login con `admin@ccb.gov.co` funciona
- [ ] Agentes se cargan desde API
- [ ] Crear conversación funciona
- [ ] Enviar mensaje funciona
- [ ] Eliminar conversación funciona
- [ ] Logout limpia token y redirige a `/login`

### 5.2 Comandos para Iniciar Todo

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

**Terminal 3 - Prisma Studio (opcional):**
```bash
cd backend
npx prisma studio
```

### 5.3 Flujo de Testing Completo

1. **Abrir frontend:** `http://localhost:3000`
2. **Hacer login:** `admin@ccb.gov.co` / `admin123`
3. **Verificar:** Debe redirigir a `/admin` (panel administrador)
4. **Logout y login como usuario:** `usuario@ccb.gov.co` / `user123`
5. **Verificar:** Debe redirigir a `/dashboard` (vista usuario)
6. **Seleccionar un agente** en el sidebar
7. **Enviar mensaje:** "Hola, ¿cómo estás?"
8. **Verificar:** Debe aparecer respuesta del agente
9. **Crear nueva conversación** (botón +)
10. **Enviar otro mensaje**
11. **Eliminar conversación** (botón 🗑️)
12. **Abrir Prisma Studio** y verificar que los datos están en la DB

---

## 🎯 FASE 6: FEATURES AVANZADAS (POST-INTEGRACIÓN)

### 6.1 Admin Panel Conectado a API

**Pendiente:**
- Sincronizar tabla de agentes en `/admin/agents` con API real
- Sincronizar tabla de usuarios en `/admin/users` con API real
- Ver chats reales en `/admin/chats` desde la DB

### 6.2 Integración con IAs Reales

**OpenAI (GPT):**
```typescript
// backend/src/services/openaiService.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function sendToGPT(messages: any[]) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages,
  });
  return response.choices[0].message.content;
}
```

**Anthropic (Claude):**
```typescript
// backend/src/services/claudeService.ts
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function sendToClaude(messages: any[]) {
  const response = await anthropic.messages.create({
    model: 'claude-3-opus-20240229',
    messages,
  });
  return response.content[0].text;
}
```

### 6.3 Features Adicionales

- **Upload de archivos:** Usar `multer` en backend
- **Búsqueda en historial:** Implementar full-text search
- **Exportar conversaciones:** Generar PDF/JSON
- **Notificaciones en tiempo real:** WebSockets con `socket.io`
- **Métricas y analytics:** Dashboard con estadísticas de uso

---

## 🚨 PROBLEMAS COMUNES Y SOLUCIONES

### Error: "Cannot connect to database"

**Solución:**
```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

### Error: "CORS policy"

**Verificar en `backend/src/index.ts`:**
```typescript
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));
```

### Error: "Token inválido"

**Solución:**
```javascript
// En consola del navegador:
localStorage.clear()
// Luego recargar y hacer login de nuevo
```

### Error: "Module not found: axios"

**Solución:**
```bash
npm install axios
```

### Error: "Port 5000 already in use"

**Solución (Windows):**
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Solución (Linux/Mac):**
```bash
lsof -ti:5000 | xargs kill -9
```

---

## 📚 DOCUMENTACIÓN ADICIONAL

### Archivos de Documentación Creados

1. ✅ `PLAN_INTEGRACION_BACKEND.md` (este archivo)
2. ✅ `GESTION_SESIONES.md` - Sistema de autenticación y expiración
3. 🔜 `BACKEND_API.md` - Documentación completa de endpoints
4. 🔜 `INTEGRACION_IA.md` - Cómo conectar con APIs de IA reales
5. 🔜 `DEPLOYMENT.md` - Deploy en producción (Vercel + Railway)

### Estructura Final del Proyecto

```
Synapse/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── seed.ts
│   │   └── dev.db (generado)
│   ├── src/
│   │   ├── index.ts
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── middleware/
│   │   └── utils/
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
├── src/
│   ├── app/
│   ├── components/
│   ├── store/
│   │   └── useChatStore.ts (refactorizado)
│   ├── lib/
│   │   └── api.ts (nuevo)
│   └── utils/
├── public/
├── .env.local (nuevo)
├── package.json
├── PLAN_INTEGRACION_BACKEND.md (este archivo)
└── GESTION_SESIONES.md
```

---

## 🎯 PRÓXIMOS PASOS INMEDIATOS

### Orden de Implementación Recomendado

1. **Crear `.env` en backend** → 5 minutos
2. **Ejecutar `prisma migrate` y `seed`** → 5 minutos
3. **Iniciar backend** → 2 minutos
4. **Crear `src/lib/api.ts`** → 10 minutos
5. **Crear `.env.local`** → 2 minutos
6. **Instalar axios** → 1 minuto
7. **Refactorizar `useChatStore.ts`** → 20 minutos
8. **Testing completo** → 15 minutos

**Tiempo total estimado:** ~1 hora

---

## ✅ CRITERIOS DE ÉXITO

### La integración está completa cuando:

- ✅ Backend corre sin errores en puerto 5000
- ✅ Frontend corre sin errores en puerto 3000
- ✅ Login con credenciales reales funciona
- ✅ Agentes se cargan desde la base de datos
- ✅ Conversaciones se guardan en la base de datos
- ✅ Mensajes se envían y reciben correctamente
- ✅ Token JWT se valida en cada petición
- ✅ Logout limpia la sesión correctamente
- ✅ Prisma Studio muestra los datos correctamente

---

## 📞 SOPORTE Y RECURSOS

### Documentación Oficial

- **Next.js:** https://nextjs.org/docs
- **Prisma:** https://www.prisma.io/docs
- **Express:** https://expressjs.com/
- **Zustand:** https://zustand-demo.pmnd.rs/
- **Axios:** https://axios-http.com/docs/intro

### Comandos Útiles

```bash
# Backend
cd backend
npm run dev              # Iniciar servidor
npm run seed             # Ejecutar seed
npx prisma studio        # Abrir Prisma Studio
npx prisma migrate dev   # Crear migración

# Frontend
npm run dev              # Iniciar Next.js
npm run build            # Build para producción
npm run lint             # Verificar errores

# Ambos
npm install              # Instalar dependencias
```

---

**Última actualización:** Noviembre 2025  
**Versión:** 1.0  
**Desarrollado para:** Cámara de Comercio de Bogotá  
**Estado:** Listo para implementación

---

## 🚀 ¿LISTO PARA EMPEZAR?

Cambia a **agent mode** y di "Empecemos con la Fase 1" para que implemente automáticamente:

1. Crear `.env` en backend
2. Crear `seed.ts`
3. Ejecutar migraciones
4. Crear `src/lib/api.ts`
5. Refactorizar store
6. Testing completo

¡Vamos a conectar todo el sistema! 💪

