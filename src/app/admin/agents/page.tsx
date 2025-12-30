"use client";
import { useMemo, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, THead, TR, TH, TD } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { agentsAPI } from '@/services/api';

type Agent = {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  active: boolean;
  apiUrl?: string | null;
};

export default function AdminAgentsPage() {
  const [open, setOpen] = useState(false);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', description: '', active: true });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadAgents();
  }, []);

  const loadAgents = async () => {
    try {
      setLoading(true);
      const response = await agentsAPI.list();
      setAgents(response.data);
    } catch (error) {
      console.error('Error loading agents:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAgents = useMemo(() => {
    if (!searchTerm.trim()) return agents;
    const term = searchTerm.toLowerCase();
    return agents.filter(a => 
      a.name.toLowerCase().includes(term) || 
      (a.description || '').toLowerCase().includes(term)
    );
  }, [agents, searchTerm]);

  const totalActivos = useMemo(() => filteredAgents.filter(r => r.active).length, [filteredAgents]);

  const addAgent = async () => {
    if (!form.name) return;
    try {
      await agentsAPI.create({
        name: form.name,
        description: form.description,
        icon: '🤖',
        color: '#C8102E',
        active: form.active,
      });
      await loadAgents();
      setOpen(false);
      setForm({ name: '', description: '', active: true });
    } catch (error) {
      console.error('Error creating agent:', error);
      alert('Error al crear agente');
    }
  };

  const toggleAgentStatus = async (id: number) => {
    try {
      const agent = agents.find(a => a.id === id);
      if (!agent) return;
      
      await agentsAPI.update(id, { active: !agent.active });
      await loadAgents();
    } catch (error) {
      console.error('Error updating agent:', error);
      alert('Error al actualizar agente');
    }
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-brand border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando agentes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold text-ccbBlack">Agentes</div>
              <div className="text-sm text-gray-600">
                {totalActivos} activos de {filteredAgents.length} agentes
              </div>
            </div>
            <Button onClick={() => setOpen(true)}>Nuevo Agente</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar por nombre o descripción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Table>
            <THead>
              <TR>
                <TH>Nombre</TH>
                <TH>Descripción</TH>
                <TH>Estado</TH>
                <TH>Acciones</TH>
              </TR>
            </THead>
            <tbody>
              {filteredAgents.map(a => (
                <TR key={a.id}>
                  <TD>
                    <div className="flex items-center gap-2">
                      <span>{a.icon}</span>
                      <span className="font-medium">{a.name}</span>
                    </div>
                  </TD>
                  <TD className="text-gray-600">{a.description}</TD>
                  <TD>
                    <Badge variant={a.active ? 'default' : 'secondary'}>
                      {a.active ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </TD>
                  <TD>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleAgentStatus(a.id)}
                    >
                      {a.active ? 'Desactivar' : 'Activar'}
                    </Button>
                  </TD>
                </TR>
              ))}
            </tbody>
          </Table>
          {filteredAgents.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No se encontraron agentes
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium">Nombre</label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ej: GPT-5"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Descripción</label>
            <Input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Descripción del agente"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
              id="active"
            />
            <label htmlFor="active" className="text-sm">Activo</label>
          </div>
          <div className="flex gap-2 pt-2">
            <Button onClick={addAgent} className="flex-1">Crear</Button>
            <Button variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancelar
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
