import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useChatStore } from '@/store/useChatStore';

/**
 * Hook que verifica si el sistema está en modo mantenimiento
 * y redirige a usuarios normales a una página de mantenimiento
 */
export function useMaintenanceCheck() {
  const router = useRouter();
  const { auth } = useChatStore();

  useEffect(() => {
    // Solo verificar para usuarios autenticados que NO son admin
    if (auth.isAuthenticated && auth.role !== 'admin') {
      checkMaintenanceStatus();
    }
  }, [auth.isAuthenticated, auth.role]);

  const checkMaintenanceStatus = async () => {
    try {
      // Intentar hacer una petición simple para verificar si el sistema está en mantenimiento
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/agents`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });

      // Si recibimos 503, el sistema está en mantenimiento
      if (response.status === 503) {
        const data = await response.json();
        // Redirigir a página de mantenimiento
        router.push('/maintenance');
      }
    } catch (error) {
      console.error('Error checking maintenance status:', error);
    }
  };

  return { checkMaintenanceStatus };
}




