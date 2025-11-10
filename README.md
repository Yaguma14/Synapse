# 🏢 IACCB - Sistema Multi-Agente IA
## Cámara de Comercio de Bogotá

Sistema de chat multi-agente con inteligencia artificial para la Cámara de Comercio de Bogotá.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=flat-square&logo=prisma)

## 📋 Descripción

Sistema completo de gestión de agentes de inteligencia artificial que permite a los usuarios de la CCB interactuar con múltiples agentes especializados, manteniendo conversaciones independientes con cada uno. Incluye un panel de administración completo para gestionar usuarios, agentes y monitorear conversaciones.

## 🚀 Tecnologías

### Frontend
- **Next.js 14** - Framework React con App Router
- **React 18** + **TypeScript** - UI moderna y type-safe
- **TailwindCSS** + **shadcn/ui** - Diseño adaptado a la marca CCB
- **Zustand** - Estado global con persistencia
- **Framer Motion** - Animaciones fluidas
- **Lucide Icons** - Iconografía moderna

### Backend
- **Node.js** + **Express** - API REST
- **TypeScript** - Desarrollo type-safe
- **Prisma ORM** - Gestión de base de datos
- **JWT** - Autenticación segura
- **bcryptjs** - Hash de contraseñas
- **SQLite** (desarrollo) / **PostgreSQL** (producción)

## 📦 Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn
- Git

### 1. Clonar repositorio

```bash
git clone https://github.com/DYaguma/IACCB.git
cd IACCB
```

### 2. Instalar dependencias

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### 3. Configurar variables de entorno

**Frontend - Crear `.env.local` en la raíz:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Backend - Crear `backend/.env`:**
```env
DATABASE_PROVIDER="sqlite"
DATABASE_URL="file:./dev.db"
JWT_SECRET="tu-clave-secreta-cambiar-en-produccion"
PORT=5000
NODE_ENV="development"
FRONTEND_ORIGIN="http://localhost:3000"
```

> 💡 **Tip:** Puedes copiar los archivos `.env.example` y renombrarlos.

### 4. Inicializar base de datos

```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

**Resultado esperado:**
```
✅ Admin creado: admin@ccb.gov.co
✅ Usuario de prueba creado: usuario@ccb.gov.co
✅ Agente creado: GPT-5
✅ Agente creado: Claude 4
✅ Agente creado: Grok Code
✅ Agente creado: DataAgent
```

### 5. Iniciar servidores

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
→ API corriendo en `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
→ App corriendo en `http://localhost:3000`

## 🔐 Credenciales de Acceso

### Administrador
- **Email:** `admin@ccb.gov.co`
- **Password:** `admin123`
- **Acceso:** Panel completo de administración

### Usuario de Prueba
- **Email:** `usuario@ccb.gov.co`
- **Password:** `user123`
- **Acceso:** Dashboard de usuario

> ⚠️ **Importante:** Cambiar estas credenciales en producción.

## 🎯 Características

### Para Usuarios
- ✅ Chat con múltiples agentes IA especializados
- ✅ Historial de conversaciones independiente por agente
- ✅ Creación y eliminación de conversaciones
- ✅ Interfaz moderna adaptada a la marca CCB
- ✅ Sesiones seguras con expiración automática (8 horas)

### Para Administradores
- ✅ Dashboard con métricas y estadísticas
- ✅ Gestión completa de agentes (crear, editar, activar/desactivar)
- ✅ Gestión de usuarios y asignación de agentes
- ✅ Monitoreo de conversaciones en tiempo real
- ✅ Configuración global del sistema
- ✅ Búsqueda avanzada en todas las vistas

## 📚 Documentación

- 📖 [Plan de Integración Backend](./PLAN_INTEGRACION_BACKEND.md) - Guía completa de integración
- 🔐 [Gestión de Sesiones](./GESTION_SESIONES.md) - Sistema de autenticación y expiración
- 🎨 [Configuración Admin](./ADMIN_CONFIGURACION_EXPLICACION.md) - Funcionalidades del panel admin
- 💬 [Historial de Conversaciones](./HISTORIAL_CONVERSACIONES_EXPLICACION.md) - Sistema de chat

## 🏗️ Estructura del Proyecto

```
IACCB/
├── backend/                    # API REST
│   ├── prisma/
│   │   ├── schema.prisma      # Modelos de base de datos
│   │   └── seed.ts            # Datos iniciales
│   ├── src/
│   │   ├── config/            # Configuración (DB, JWT)
│   │   ├── controllers/       # Lógica de negocio
│   │   ├── routes/            # Rutas de la API
│   │   ├── services/          # Servicios
│   │   ├── middleware/        # Autenticación
│   │   └── utils/             # Utilidades
│   └── package.json
├── src/                        # Frontend Next.js
│   ├── app/                   # Páginas (App Router)
│   │   ├── login/            # Autenticación
│   │   ├── dashboard/        # Vista usuario
│   │   └── admin/            # Panel administrador
│   ├── components/            # Componentes React
│   │   ├── ui/               # Componentes base (shadcn)
│   │   └── admin/            # Componentes admin
│   ├── store/                 # Estado global (Zustand)
│   ├── lib/                   # Cliente API
│   └── utils/                 # Utilidades
├── public/                     # Archivos estáticos
│   └── ccb-logo.png          # Logo CCB
├── docs/                       # Documentación adicional
└── package.json
```

## 🔧 Scripts Disponibles

### Frontend
```bash
npm run dev          # Iniciar en desarrollo
npm run build        # Compilar para producción
npm run start        # Iniciar en producción
npm run lint         # Verificar código
```

### Backend
```bash
npm run dev          # Iniciar en desarrollo
npm run build        # Compilar TypeScript
npm run start        # Iniciar en producción
npm run seed         # Poblar base de datos
npx prisma studio    # Abrir Prisma Studio (GUI DB)
npx prisma migrate   # Crear migración
```

## 🌐 Endpoints API

### Autenticación
- `POST /users/register` - Registrar usuario
- `POST /users/login` - Iniciar sesión
- `GET /users/me` - Obtener perfil (requiere auth)

### Agentes
- `GET /agents` - Listar agentes
- `POST /agents` - Crear agente (admin)
- `PUT /agents/:id` - Actualizar agente (admin)
- `DELETE /agents/:id` - Eliminar agente (admin)

### Chats
- `GET /chats` - Listar conversaciones del usuario
- `GET /chats/:id` - Obtener conversación específica
- `POST /chats` - Crear conversación
- `POST /chats/:id/messages` - Enviar mensaje
- `DELETE /chats/:id` - Eliminar conversación

## 🚀 Despliegue

### Frontend (Vercel)
```bash
vercel --prod
```

### Backend (Railway/Render)
1. Conectar repositorio
2. Configurar variables de entorno
3. Cambiar `DATABASE_PROVIDER` a `postgresql`
4. Ejecutar `npx prisma migrate deploy`

## 🤝 Contribuir

Este es un proyecto privado de la Cámara de Comercio de Bogotá. Para contribuir:

1. Crear una rama feature: `git checkout -b feature/nueva-funcionalidad`
2. Commit cambios: `git commit -m "Agregar nueva funcionalidad"`
3. Push a la rama: `git push origin feature/nueva-funcionalidad`
4. Crear Pull Request

## 📝 Roadmap

### Fase 1 - Completada ✅
- [x] Frontend con Next.js 14
- [x] Backend con Express + Prisma
- [x] Autenticación JWT
- [x] Panel de administración
- [x] Sistema de chat multi-agente

### Fase 2 - En Progreso 🚧
- [ ] Integración con APIs de IA reales (OpenAI, Anthropic)
- [ ] WebSockets para chat en tiempo real
- [ ] Upload de archivos
- [ ] Exportar conversaciones (PDF/JSON)

### Fase 3 - Planeado 📋
- [ ] Análisis y métricas avanzadas
- [ ] Notificaciones push
- [ ] Búsqueda full-text en conversaciones
- [ ] Integración con sistemas CCB

## 🐛 Problemas Conocidos

- ⚠️ Warning de `themeColor` en metadata (Next.js 14) - No afecta funcionalidad
- ⚠️ Error EPERM en `.next/trace` (Windows) - No afecta desarrollo

## 📄 Licencia

Privado - © 2025 Cámara de Comercio de Bogotá

## 👥 Equipo

Desarrollado para la Cámara de Comercio de Bogotá

---

**Última actualización:** Noviembre 2025  
**Versión:** 1.0.0  
**Estado:** En desarrollo activo 🚀

