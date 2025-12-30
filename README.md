# 🏢 CCB Multi-Agent Chat System

Sistema de chat multi-agente para la **Cámara de Comercio de Bogotá (CCB)** con integración de IA.

---

## 🚀 CÓMO EJECUTAR

### 1️⃣ Backend (Terminal 1)
```bash
cd backend
npm run dev
```
**Verás:** `✅ API escuchando en http://localhost:5000`

### 2️⃣ Frontend (Terminal 2)
```bash
npm run dev
```
**Verás:** `✓ Ready in 14.7s`

### 3️⃣ Abrir Navegador
```
http://localhost:3000
```

---

## ✅ FUNCIONALIDADES IMPLEMENTADAS

### Panel de Administrador
- ✅ **Dashboard con métricas en tiempo real:**
  - Total de usuarios registrados
  - Total de agentes configurados
  - Total de conversaciones
  - Usuarios activos hoy
  - Gráfico de actividad semanal
  
- ✅ **Gestión de Agentes:**
  - Ver todos los agentes (activos e inactivos)
  - Activar/desactivar agentes
  - Los cambios se reflejan en tiempo real en la vista del usuario
  - Búsqueda por nombre o descripción
  
- ✅ **Gestión de Usuarios:**
  - Ver todos los usuarios registrados
  - Ver total de chats por usuario
  - Fecha de registro
  - Búsqueda por email
  
- ✅ **Monitoreo de Chats:**
  - Ver TODAS las conversaciones del sistema
  - Información de usuario y agente
  - Cantidad de mensajes por conversación
  - Última actualización
  - Búsqueda por título, agente o usuario

### Panel de Usuario
- ✅ **Chat multi-agente:**
  - Seleccionar entre agentes activos
  - Múltiples conversaciones por agente
  - Historial de conversaciones
  - Eliminar conversaciones
  
- ✅ **Integración con IA:**
  - SQL Agent (Cloud Run) integrado
  - Respuestas en tiempo real
  - Persistencia en base de datos

---

## 🔑 CREDENCIALES

| Tipo | Email | Password |
|------|-------|----------|
| **Usuario** | usuario@ccb.gov.co | user123 |
| **Admin** | admin@ccb.gov.co | admin123 |

---

## 🛠️ Tecnologías

### Frontend
- **Next.js 14** + React + TypeScript
- **TailwindCSS** + shadcn/ui
- **Zustand** (estado global)
- **Framer Motion** (animaciones)

### Backend
- **Node.js** + Express + TypeScript
- **Prisma ORM**
- **Neon PostgreSQL** (Cloud)
- **JWT** Authentication
- **bcryptjs** (hash de contraseñas)

---

## 📁 Estructura del Proyecto

```
Synapse/
├── src/                          # Frontend (Next.js)
│   ├── app/                     # Páginas
│   │   ├── login/              # Login/Registro
│   │   ├── dashboard/          # Dashboard usuario
│   │   └── admin/              # Panel admin
│   ├── components/              # Componentes React
│   │   ├── ui/                 # shadcn/ui
│   │   └── admin/              # Componentes admin
│   ├── services/                # API Client
│   │   ├── api.ts              # API general
│   │   └── adminAPI.ts         # API admin
│   ├── store/                   # Zustand
│   │   └── useChatStore.ts     # Estado global
│   └── styles/                  # CSS
│
├── backend/                     # Backend (Express)
│   ├── src/
│   │   ├── config/             # DB, JWT
│   │   ├── controllers/        # REST Controllers
│   │   ├── middleware/         # Auth
│   │   ├── routes/             # API Routes
│   │   ├── services/           # Business Logic
│   │   └── utils/              # Helpers
│   └── prisma/
│       ├── schema.prisma       # DB Schema
│       ├── seed.ts             # Datos iniciales
│       └── migrations/         # Migraciones
│
└── public/                      # Assets
    └── ccb-logo.png            # Logo CCB
```

---

## 🤖 Agentes IA

| Agente | Descripción | Tipo |
|--------|-------------|------|
| **GPT-5** 🧠 | Modelo general de propósito amplio | Simulado |
| **Claude 4** 💬 | Razonamiento y redacción | Simulado |
| **Grok Code** ⚙️ | Programación y debugging | Simulado |
| **DataAgent** 📊 | Análisis de datos | Simulado |
| **SQL Agent** 🗄️ | Consultas SQL con contexto vectorial | **Real (Cloud Run)** |

---

## 📡 API Endpoints

### Autenticación
```
POST /users/register    # Registrar usuario
POST /users/login       # Login (devuelve JWT)
GET  /users/me          # Perfil del usuario
```

### Agentes
```
GET    /agents          # Listar agentes (activos para users, todos para admin)
POST   /agents          # Crear agente (admin)
PUT    /agents/:id      # Actualizar agente (admin)
DELETE /agents/:id      # Eliminar agente (admin)
```

### Chats
```
GET    /chats              # Listar conversaciones del usuario
POST   /chats              # Crear conversación
GET    /chats/all          # Listar TODAS las conversaciones (admin)
GET    /chats/:id          # Obtener conversación
POST   /chats/:id/messages # Enviar mensaje
DELETE /chats/:id          # Eliminar conversación
```

### Configuraciones (Admin)
```
GET    /settings           # Listar todas las configuraciones
GET    /settings/:key      # Obtener una configuración
PUT    /settings/:key      # Actualizar una configuración
PUT    /settings/bulk/update # Actualizar múltiples configuraciones
```

### Estadísticas (Admin)
```
GET    /users/list         # Listar todos los usuarios
GET    /users/stats        # Estadísticas del sistema
```

---

## 🗄️ Base de Datos (Neon PostgreSQL)

### Modelos:

**User**
- id, email, password (hash), role, createdAt

**Agent**
- id, name, description, icon, color, apiUrl, active

**Chat**
- id, userId, agentId, title, messages (JSONB), createdAt, updatedAt

**Setting**
- id, key, name, description, enabled, category, createdAt, updatedAt

---

## ✨ Funcionalidades

### Para Usuarios:
- ✅ Login/Registro
- ✅ Ver agentes activos
- ✅ Crear conversaciones
- ✅ Enviar mensajes
- ✅ Recibir respuestas de IA
- ✅ Historial de conversaciones
- ✅ Múltiples chats por agente
- ✅ Eliminar conversaciones

### Para Administradores:
- ✅ Dashboard con estadísticas reales
- ✅ Gestionar agentes (CRUD)
- ✅ Activar/desactivar agentes
- ✅ Ver todos los usuarios
- ✅ Monitorear conversaciones
- ✅ Búsqueda en todas las vistas
- ✅ **Configuración del sistema persistente:**
  - ✅ Analítica (métricas de uso)
  - ✅ Logs detallados
  - ✅ Notificaciones por email
  - ✅ Backup automático
  - ✅ Caché de respuestas
  - ✅ Rate limiting
  - ✅ Auditoría de acciones
  - ✅ **Modo mantenimiento (FUNCIONAL):**
    - Bloquea acceso de usuarios normales
    - Admins pueden seguir accediendo
    - Página de mantenimiento personalizada
    - Redirección automática
  - ✅ Los cambios se aplican en tiempo real
  - ✅ Persistencia en base de datos

### Integración con IA:
- ✅ SQL Agent conectado a Cloud Run
- ✅ Base vectorial para contexto
- ✅ Respuestas en tiempo real
- ✅ Persistencia en Neon

---

## 🎨 Diseño

### Colores Institucionales CCB
```css
Rojo Principal: #C8102E
Rojo Oscuro: #A10E24
Negro CCB: #2B2B2B
Gris Claro: #F4F4F4
```

### Características:
- Diseño limpio y moderno
- Modo claro (institucional)
- Responsive
- Animaciones suaves
- Accesibilidad

---

## 🔧 Configuración

### Backend (`.env`)
```env
DATABASE_URL="postgresql://neondb_owner:***@ep-dark-salad-***.neon.tech/neondb?sslmode=require"
JWT_SECRET="ccb-multi-agent-secret-2024"
PORT=5000
NODE_ENV="development"
FRONTEND_ORIGIN="http://localhost:3000"
SQL_AGENT_URL="https://agentsql1-1043767352976.southamerica-east1.run.app"
```

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## 📦 Scripts Útiles

### Frontend
```bash
npm run dev          # Desarrollo
npm run build        # Build producción
npm run start        # Iniciar producción
```

### Backend
```bash
npm run dev          # Desarrollo
npm run build        # Compilar TypeScript
npm run start        # Iniciar producción
npm run seed         # Poblar base de datos
npx prisma studio    # Ver DB visualmente
npx prisma generate  # Regenerar cliente
```

---

## 🧪 Probar el Sistema

### 1. Como Usuario
```
1. Login: usuario@ccb.gov.co / user123
2. Selecciona "SQL Agent"
3. Envía: "¿Cómo consulto usuarios en SQL?"
4. Recibirás respuesta del agente real
5. El chat se guarda en Neon
```

### 2. Como Admin
```
1. Login: admin@ccb.gov.co / admin123
2. Dashboard: Ver estadísticas reales
3. Agentes: Activar/desactivar (se refleja en usuarios)
4. Usuarios: Ver lista de usuarios
5. Chats: Monitorear todas las conversaciones
```

---

## 🐛 Solución de Problemas

### Puerto ocupado
```bash
npx kill-port 5000
npx kill-port 3000
```

### Backend no conecta a Neon
```bash
cd backend
cat .env  # Verificar DATABASE_URL
npx prisma studio  # Ver si conecta
```

### Frontend no conecta con Backend
```bash
cat .env.local  # Verificar NEXT_PUBLIC_API_URL
curl http://localhost:5000/health  # Verificar backend
```

---

## 📊 Flujo de Datos

```
Usuario → Frontend → Backend → Neon PostgreSQL
                        ↓
                   SQL Agent (Cloud Run)
                        ↓
                   Base Vectorial
                        ↓
                   Respuesta IA
```

---

## 🌐 Despliegue

### Frontend → Vercel
- Conectar repo GitHub
- Configurar `NEXT_PUBLIC_API_URL`
- Deploy automático

### Backend → Railway/Render
- Conectar repo GitHub
- Configurar variables de entorno
- Deploy automático

### Base de Datos → Neon
- Ya configurada
- Plan gratis: 0.5GB
- Auto-scaling

---

## ✅ Estado del Proyecto

- ✅ Backend funcionando con Neon
- ✅ Frontend conectado al backend
- ✅ Autenticación JWT implementada
- ✅ Roles de usuario funcionando
- ✅ Agentes activos/inactivos sincronizados
- ✅ SQL Agent integrado
- ✅ Panel admin operativo
- ✅ Datos reales (no mock)
- ✅ Código limpio y organizado

---

## 📝 Notas Importantes

1. **Agentes Activos/Inactivos:**
   - Admin ve TODOS los agentes (activos e inactivos)
   - Usuarios solo ven agentes ACTIVOS
   - Al desactivar un agente, desaparece del sidebar del usuario

2. **Persistencia:**
   - Todos los chats se guardan en Neon
   - Sesiones duran 8 horas
   - Conversaciones persisten entre sesiones

3. **SQL Agent:**
   - Conectado a Cloud Run
   - Usa base vectorial para contexto
   - Respuestas reales de IA

---

**Versión:** 1.0.0  
**Estado:** ✅ Producción Ready  
**Desarrollado para:** Cámara de Comercio de Bogotá
