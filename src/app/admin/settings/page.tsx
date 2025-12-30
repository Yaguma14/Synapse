"use client";
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useState, useMemo, useEffect } from 'react';
import { Search, Save } from 'lucide-react';
import { adminAPI } from '@/services/adminAPI';

type Setting = {
  id: number;
  key: string;
  name: string;
  description: string;
  enabled: boolean;
  category: string;
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [originalSettings, setOriginalSettings] = useState<Setting[]>([]);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getSettings();
      if (response.success) {
        setSettings(response.data);
        setOriginalSettings(JSON.parse(JSON.stringify(response.data)));
        setHasChanges(false);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSettings = useMemo(() => {
    if (!searchTerm.trim()) return settings;
    const term = searchTerm.toLowerCase();
    return settings.filter(s => 
      s.name.toLowerCase().includes(term) || 
      s.description.toLowerCase().includes(term) ||
      s.category.toLowerCase().includes(term)
    );
  }, [settings, searchTerm]);

  const toggleSetting = (key: string) => {
    setSettings(prev => prev.map(s => s.key === key ? { ...s, enabled: !s.enabled } : s));
    setHasChanges(true);
  };

  const saveChanges = async () => {
    try {
      setSaving(true);
      
      // Encontrar configuraciones que cambiaron
      const changedSettings = settings.filter((s, index) => {
        const original = originalSettings[index];
        return original && s.enabled !== original.enabled;
      }).map(s => ({ key: s.key, enabled: s.enabled }));

      if (changedSettings.length === 0) {
        console.log('No hay cambios para guardar');
        return;
      }

      const response = await adminAPI.bulkUpdateSettings(changedSettings);
      
      if (response.success) {
        console.log('✅ Configuraciones guardadas exitosamente');
        setOriginalSettings(JSON.parse(JSON.stringify(settings)));
        setHasChanges(false);
        
        // Recargar para obtener el estado actualizado
        await loadSettings();
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const enabledCount = useMemo(() => filteredSettings.filter(s => s.enabled).length, [filteredSettings]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-brand border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando configuraciones...</p>
        </div>
      </div>
    );
  }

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
            <div key={setting.key} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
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
                onClick={() => toggleSetting(setting.key)}
              >
                {setting.enabled ? 'Activado' : 'Desactivado'}
              </button>
            </div>
          ))
        )}
        <div className="pt-4 border-t border-gray-200 flex items-center gap-3">
          <Button 
            onClick={saveChanges} 
            disabled={!hasChanges || saving}
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Guardando...' : 'Guardar cambios'}
          </Button>
          {hasChanges && (
            <span className="text-sm text-amber-600">
              Hay cambios sin guardar
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}


