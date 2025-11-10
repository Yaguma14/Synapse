# 🔐 Gestión de Sesiones - Cámara de Comercio de Bogotá

Este documento explica cómo funciona el sistema de autenticación y gestión de sesiones en la aplicación.

## 📋 Características Implementadas

### ✅ Opción 3: No Persistir Autenticación (Desarrollo)
**Ubicación:** `src/store/useChatStore.ts` líneas 178-180

Esta opción está **comentada por defecto** pero disponible para desarrollo. Cuando se activa:
- El estado de autenticación NO se guarda en localStorage
- Cada vez que recargas la página, debes hacer login nuevamente
- Las conversaciones y agentes SÍ se mantienen

**Para activar (desarrollo):**
```typescript
// En src/store/useChatStore.ts, descomenta la línea:
partialize: (state) => ({ 
  conversations: state.conversations, 
  activeAgentId: state.activeAgentId, 
  activeConversationId: state.activeConversationId, 
  agents: state.agents 
}),
```

### ✅ Opción 4: Sesión con Expiración (Producción) - ACTIVA
**Ubicación:** `src/store/useChatStore.ts`

Esta opción está **activa por defecto** y es ideal para producción:
- La sesión dura **8 horas** desde el login
- Después de 8 horas, la sesión expira automáticamente
- El usuario debe volver a hacer login
- Se valida la expiración en cada navegación

**Configuración actual:**
```typescript
const SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 horas en milisegundos
```

## 🔧 Cómo Funciona

### 1. Login
Cuando un usuario hace login:
```typescript
login: (email, password) => {
  const SESSION_DURATION = 8 * 60 * 60 * 1000;
  const expiresAt = Date.now() + SESSION_DURATION;
  
  // Se guarda el timestamp de expiración
  set({ auth: { isAuthenticated: true, role: 'admin', email, expiresAt } });
}
```

### 2. Validación de Expiración
En cada carga de página o navegación:
```typescript
checkSessionExpiration: () => {
  const { auth } = get();
  if (auth.isAuthenticated && auth.expiresAt && Date.now() > auth.expiresAt) {
    // Sesión expirada → logout automático
    set({ auth: { isAuthenticated: false, role: null, email: null, expiresAt: null } });
  }
}
```

### 3. Puntos de Validación
La función `checkSessionExpiration()` se llama en:
- ✅ `src/app/page.tsx` - Página principal
- ✅ `src/app/admin/layout.tsx` - Panel de administración
- ✅ `src/app/dashboard/page.tsx` - Dashboard de usuario

## ⚙️ Configuración para Diferentes Entornos

### Desarrollo Local
Si quieres que siempre pida login al recargar:
1. Abre `src/store/useChatStore.ts`
2. Descomenta la línea 180 (partialize)
3. Recarga la aplicación

### Producción
La configuración actual ya está lista para producción:
- Sesión de 8 horas
- Validación automática
- Logout automático al expirar

### Ajustar Duración de Sesión
Para cambiar la duración (ejemplo: 4 horas):
```typescript
const SESSION_DURATION = 4 * 60 * 60 * 1000; // 4 horas
```

Para sesión de 1 día:
```typescript
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 horas
```

## 🛡️ Seguridad

### Credenciales de Administrador
- **Email:** `admin@ccb.gov.co`
- **Password:** `admin123`
- ⚠️ **IMPORTANTE:** Estas credenciales están hardcodeadas en `src/store/useChatStore.ts` líneas 59-60
- 🔒 **Recomendación:** En producción, mover a variables de entorno o backend con JWT real

### Mejoras Futuras para Producción
1. **Backend JWT:** Implementar autenticación real con el backend Node.js/Express
2. **Refresh Tokens:** Añadir tokens de refresco para renovar sesión sin re-login
3. **Variables de Entorno:** Mover credenciales a `.env`
4. **Rate Limiting:** Limitar intentos de login
5. **2FA:** Autenticación de dos factores para administradores

## 🧪 Pruebas

### Probar Expiración de Sesión
Para probar rápidamente la expiración:
1. Cambia temporalmente `SESSION_DURATION` a 30 segundos:
   ```typescript
   const SESSION_DURATION = 30 * 1000; // 30 segundos
   ```
2. Haz login
3. Espera 30 segundos
4. Recarga la página → deberías ser redirigido a `/login`

### Limpiar Sesión Manualmente
Si necesitas forzar un logout:
1. Abre DevTools (F12)
2. Consola → ejecuta: `localStorage.clear()`
3. Recarga la página

## 📊 Estado Actual

| Característica | Estado | Ubicación |
|---------------|--------|-----------|
| Expiración de sesión (8h) | ✅ Activo | `useChatStore.ts` |
| Validación automática | ✅ Activo | Todas las páginas |
| Persistencia opcional | ✅ Disponible | `useChatStore.ts` L180 |
| Logout manual | ✅ Activo | Navbar/AdminNavbar |
| Credenciales admin | ⚠️ Hardcoded | `useChatStore.ts` L59-60 |

## 🚀 Próximos Pasos

1. ✅ Implementado: Sistema de expiración de sesión
2. ✅ Implementado: Validación automática en todas las rutas
3. 🔜 Pendiente: Integrar con backend JWT
4. 🔜 Pendiente: Mover credenciales a variables de entorno
5. 🔜 Pendiente: Implementar refresh tokens

---

**Última actualización:** Noviembre 2025  
**Versión:** 1.0  
**Desarrollado para:** Cámara de Comercio de Bogotá

