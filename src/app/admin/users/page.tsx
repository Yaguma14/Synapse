"use client";
import usersData from '@/data/users.json';
import agentsData from '@/data/agents.json';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, THead, TR, TH, TD } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog } from '@/components/ui/dialog';
import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';

type User = typeof usersData[number];

export default function AdminUsersPage() {
  const [rows, setRows] = useState<User[]>(usersData as User[]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<User | null>(null);
  const [agentId, setAgentId] = useState<number>(agentsData[0].id);
  const [searchTerm, setSearchTerm] = useState('');
  const [agentSearchTerm, setAgentSearchTerm] = useState('');

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return rows;
    const term = searchTerm.toLowerCase();
    return rows.filter(u => 
      u.name.toLowerCase().includes(term) || 
      u.email.toLowerCase().includes(term)
    );
  }, [rows, searchTerm]);

  const filteredAgents = useMemo(() => {
    if (!agentSearchTerm.trim()) return agentsData;
    const term = agentSearchTerm.toLowerCase();
    return agentsData.filter(a => 
      a.name.toLowerCase().includes(term) ||
      a.description.toLowerCase().includes(term)
    );
  }, [agentSearchTerm]);

  const assignAgent = () => {
    if (!selected) return;
    const updated = rows.map(u => u.id === selected.id ? { ...u, agents: Array.from(new Set([...(u.agents as number[]), agentId])) } : u);
    setRows(updated);
    setOpen(false);
    setAgentSearchTerm('');
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold text-ccbBlack">Usuarios</div>
            <div className="text-sm text-gray-500">{filteredUsers.length} de {rows.length} usuarios</div>
          </div>
        </div>
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input 
            type="text"
            placeholder="Buscar por nombre o correo electrónico..."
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
              <TH>Correo</TH>
              <TH>Agentes asignados</TH>
              <TH></TH>
            </TR>
          </THead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <TR>
                <TD colSpan={4} className="text-center text-gray-500 py-8">
                  No se encontraron usuarios que coincidan con "{searchTerm}"
                </TD>
              </TR>
            ) : (
              filteredUsers.map(u => (
                <TR key={u.id}>
                  <TD className="font-medium">{u.name}</TD>
                  <TD className="text-gray-600">{u.email}</TD>
                  <TD className="text-gray-600">{(u.agents as number[]).map(id => agentsData.find(a => a.id === id)?.name).join(', ')}</TD>
                  <TD className="text-right">
                    <Button onClick={() => { setSelected(u); setOpen(true); }}>Asignar agente</Button>
                  </TD>
                </TR>
              ))
            )}
          </tbody>
        </Table>
      </CardContent>

      <Dialog open={open} onOpenChange={(isOpen) => { setOpen(isOpen); if (!isOpen) setAgentSearchTerm(''); }} title={`Asignar agente a ${selected?.name ?? ''}`} footer={
        <>
          <Button variant="ghost" onClick={() => { setOpen(false); setAgentSearchTerm(''); }}>Cancelar</Button>
          <Button onClick={assignAgent}>Asignar</Button>
        </>
      }>
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input 
              type="text"
              placeholder="Buscar agente por nombre o descripción..."
              value={agentSearchTerm}
              onChange={(e) => setAgentSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="text-xs text-gray-500">
            {filteredAgents.length} de {agentsData.length} agentes
          </div>
          <div className="max-h-64 space-y-2 overflow-y-auto pr-2">
            {filteredAgents.length === 0 ? (
              <div className="text-center text-sm text-gray-500 py-4">
                No se encontraron agentes que coincidan con "{agentSearchTerm}"
              </div>
            ) : (
              filteredAgents.map(a => (
                <label 
                  key={a.id} 
                  className={`flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${
                    agentId === a.id ? 'border-brand bg-brand/5' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="agent" 
                    value={a.id} 
                    checked={agentId === a.id} 
                    onChange={() => setAgentId(a.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-ccbBlack">{a.icon} {a.name}</div>
                    <div className="text-xs text-gray-600 mt-0.5">{a.description}</div>
                  </div>
                </label>
              ))
            )}
          </div>
        </div>
      </Dialog>
    </Card>
  );
}


