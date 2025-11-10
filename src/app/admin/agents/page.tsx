"use client";
import { useMemo, useState } from 'react';
import agentsData from '@/data/agents.json';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, THead, TR, TH, TD } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

type Agent = typeof agentsData[number];

export default function AdminAgentsPage() {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Agent[]>(agentsData as Agent[]);
  const [form, setForm] = useState({ name: '', description: '', model: '', category: '', active: true });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAgents = useMemo(() => {
    if (!searchTerm.trim()) return rows;
    const term = searchTerm.toLowerCase();
    return rows.filter(a => 
      a.name.toLowerCase().includes(term) || 
      a.description.toLowerCase().includes(term) ||
      ((a as any).model ?? '').toLowerCase().includes(term) ||
      ((a as any).category ?? '').toLowerCase().includes(term)
    );
  }, [rows, searchTerm]);

  const totalActivos = useMemo(() => filteredAgents.filter(r => r.active).length, [filteredAgents]);

  const addAgent = () => {
    if (!form.name) return;
    const next: Agent = {
      id: Math.max(0, ...rows.map(r => r.id)) + 1,
      name: form.name,
      description: form.description,
      icon: '🤖',
      color: '#C8102E',
      active: form.active,
      model: form.model || 'custom',
      category: form.category || 'General'
    } as Agent;
    setRows([next, ...rows]);
    setOpen(false);
    setForm({ name: '', description: '', model: '', category: '', active: true });
  };

  const toggleAgentStatus = (id: number) => {
    setRows(prev => prev.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold text-ccbBlack">Agentes</div>
              <div className="text-sm text-gray-500">{totalActivos} activos de {filteredAgents.length} mostrados ({rows.length} total)</div>
            </div>
            <Button onClick={() => setOpen(true)}>Nuevo Agente</Button>
          </div>
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input 
              type="text"
              placeholder="Buscar por nombre, descripción, modelo o categoría..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Nombre</TH>
                <TH>Descripción</TH>
                <TH>Modelo</TH>
                <TH>Categoría</TH>
                <TH>Estado</TH>
                <TH></TH>
              </TR>
            </THead>
            <tbody>
              {filteredAgents.length === 0 ? (
                <TR>
                  <TD colSpan={6} className="text-center text-gray-500 py-8">
                    No se encontraron agentes que coincidan con "{searchTerm}"
                  </TD>
                </TR>
              ) : (
                filteredAgents.map((a) => (
                  <TR key={a.id}>
                    <TD className="font-medium">{a.icon} {a.name}</TD>
                    <TD className="text-gray-600">{a.description}</TD>
                    <TD className="text-gray-600">{(a as any).model ?? '—'}</TD>
                    <TD className="text-gray-600">{(a as any).category ?? '—'}</TD>
                    <TD>{a.active ? <Badge variant="secondary">Activo</Badge> : <Badge variant="danger">Inactivo</Badge>}</TD>
                    <TD className="text-right">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => toggleAgentStatus(a.id)}
                      >
                        {a.active ? 'Desactivar' : 'Activar'}
                      </Button>
                    </TD>
                  </TR>
                ))
              )}
            </tbody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen} title="Nuevo Agente" footer={
        <>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button onClick={addAgent}>Guardar</Button>
        </>
      }>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm text-gray-600">Nombre</label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm text-gray-600">Descripción</label>
            <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-600">Modelo</label>
            <Input value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-600">Categoría</label>
            <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </div>
        </div>
      </Dialog>
    </div>
  );
}


