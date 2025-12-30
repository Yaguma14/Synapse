"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useChatStore } from '@/store/useChatStore';
import { Construction, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function MaintenancePage() {
  const router = useRouter();
  const { auth, logout } = useChatStore();

  useEffect(() => {
    // Si es admin, redirigir al panel de admin
    if (auth.isAuthenticated && auth.role === 'admin') {
      router.replace('/admin');
    }
  }, [auth, router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleRetry = () => {
    // Intentar volver al dashboard
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white p-4 rounded-2xl shadow-lg mb-4">
            <Image
              src="/ccb-logo.png"
              alt="CCB Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </div>
        </div>

        {/* Card de mantenimiento */}
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Icono */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-100 rounded-full mb-6">
            <Construction className="h-10 w-10 text-amber-600" />
          </div>

          {/* Título */}
          <h1 className="text-2xl font-bold text-ccbBlack mb-3">
            Sistema en Mantenimiento
          </h1>

          {/* Descripción */}
          <p className="text-gray-600 mb-6 leading-relaxed">
            Estamos realizando tareas de mantenimiento para mejorar nuestros servicios.
            Por favor, intenta acceder más tarde.
          </p>

          {/* Información adicional */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-amber-800">
              <strong>Nota:</strong> El acceso estará disponible nuevamente una vez finalizado el mantenimiento.
            </p>
          </div>

          {/* Botones */}
          <div className="space-y-3">
            <Button
              onClick={handleRetry}
              className="w-full"
              variant="default"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Reintentar acceso
            </Button>

            <Button
              onClick={handleLogout}
              className="w-full"
              variant="outline"
            >
              Cerrar sesión
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              Cámara de Comercio de Bogotá
            </p>
          </div>
        </div>

        {/* Mensaje de contacto */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            ¿Necesitas ayuda urgente?{' '}
            <a
              href="mailto:soporte@ccb.gov.co"
              className="text-brand hover:underline font-medium"
            >
              Contáctanos
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}




