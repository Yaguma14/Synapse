"use client";
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';

type Setting = {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category: string;
};

const initialSettings: Setting[] = [
  { id: 'analytics', name: 'Analítica', description: 'Habilita métricas de uso y estadísticas del sistema.', enabled: true, category: 'Monitoreo' },
  { id: 'logs', name: 'Logs detallados', description: 'Guarda logs extendidos de todas las operaciones.', enabled: false, category: 'Monitoreo' },
  { id: 'notifications', name: 'Notificaciones', description: 'Envía notificaciones por email a administradores.', enabled: true, category: 'Comunicación' },
  { id: 'backup', name: 'Backup automático', description: 'Realiza copias de seguridad diarias de la base de datos.', enabled: true, category: 'Seguridad' },
  { id: 'cache', name: 'Caché de respuestas', description: 'Almacena en caché las respuestas de agentes para mejorar rendimiento.', enabled: false, category: 'Rendimiento' },
  { id: 'rate-limit', name: 'Límite de peticiones', description: 'Limita el número de peticiones por usuario por hora.', enabled: true, category: 'Seguridad' },
  { id: 'audit', name: 'Auditoría', description: 'Registra todas las acciones de administradores.', enabled: true, category: 'Seguridad' },
  { id: 'maintenance', name: 'Modo mantenimiento', description: 'Desactiva el acceso de usuarios temporalmente.', enabled: false, category: 'Sistema' },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Setting[]>(initialSettings);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSettings = useMemo(() => {
    if (!searchTerm.trim()) return settings;
    const term = searchTerm.toLowerCase();
    return settings.filter(s => 
      s.name.toLowerCase().includes(term) || 
      s.description.toLowerCase().includes(term) ||
      s.category.toLowerCase().includes(term)
    );
  }, [settings, searchTerm]);

  const toggleSetting = (id: string) => {
    setSettings(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const enabledCount = useMemo(() => filteredSettings.filter(s => s.enabled).length, [filteredSettings]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold text-ccbBlack">Configuración</div>
            <div className="text-sm text-gray-500">{enabledCount} activas de {filteredSettings.length} mostradas ({settings.length} total)</div>
          </div>
        </div>
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input 
            type="text"
            placeholder="Buscar configuración por nombre, descripción o categoría..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {filteredSettings.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No se encontraron configuraciones que coincidan con "{searchTerm}"
          </div>
        ) : (
          filteredSettings.map(setting => (
            <div key={setting.id} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="font-medium text-ccbBlack">{setting.name}</div>
                  <Badge variant="default" className="text-xs">{setting.category}</Badge>
                </div>
                <div className="text-sm text-gray-600 mt-1">{setting.description}</div>
              </div>
              <button 
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  setting.enabled 
                    ? 'border-brand bg-brand/10 text-brand' 
                    : 'border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
                onClick={() => toggleSetting(setting.id)}
              >
                {setting.enabled ? 'Activado' : 'Desactivado'}
              </button>
            </div>
          ))
        )}
        <div className="pt-4 border-t border-gray-200">
          <Button>Guardar cambios</Button>
        </div>
      </CardContent>
    </Card>
  );
}


