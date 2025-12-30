"use client";
import { useMemo, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, THead, TR, TH, TD } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { adminAPI } from '@/services/adminAPI';
import { agentsAPI } from '@/services/api';

type User = {
  id: number;
  email: string;
  role: string;
  createdAt: string;
  totalChats: number;
  agents?: number[];
};

type Agent = {
  id: number;
  name: string;
  description: string;
  icon: string;
};

export default function AdminUsersPage() {
  const [open, setOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedAgents, setSelectedAgents] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [agentSearchTerm, setAgentSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [usersResponse, agentsResponse] = await Promise.all([
        adminAPI.getUsers(),
        agentsAPI.list(),
      ]);
      setUsers(usersResponse.data);
      setAgents(agentsResponse.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    const term = searchTerm.toLowerCase();
    return users.filter(u => 
      u.email.toLowerCase().includes(term)
    );
  }, [users, searchTerm]);

  const filteredAgentsForModal = useMemo(() => {
    if (!agentSearchTerm.trim()) return agents;
    const term = agentSearchTerm.toLowerCase();
    return agents.filter(a => 
      a.name.toLowerCase().includes(term) || 
      (a.description || '').toLowerCase().includes(term)
    );
  }, [agents, agentSearchTerm]);

  const openAssignModal = (user: User) => {
    setSelectedUser(user);
    setSelectedAgents(user.agents || []);
    setAgentSearchTerm('');
    setOpen(true);
  };

  const toggleAgent = (agentId: number) => {
    setSelectedAgents(prev =>
      prev.includes(agentId) ? prev.filter(id => id !== agentId) : [...prev, agentId]
    );
  };

  const saveAssignment = () => {
    if (!selectedUser) return;
    // TODO: Implementar endpoint en backend
    console.log('Asignar agentes', selectedAgents, 'al usuario', selectedUser.id);
    setOpen(false);
    setSelectedUser(null);
    setSelectedAgents([]);
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-brand border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando usuarios...</p>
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
              <div className="text-lg font-semibold text-ccbBlack">Usuarios</div>
              <div className="text-sm text-gray-600">{filteredUsers.length} usuarios</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar por email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Table>
            <THead>
              <TR>
                <TH>Email</TH>
                <TH>Rol</TH>
                <TH>Total Chats</TH>
                <TH>Fecha Registro</TH>
                <TH>Acciones</TH>
              </TR>
            </THead>
            <tbody>
              {filteredUsers.map(u => (
                <TR key={u.id}>
                  <TD className="font-medium">{u.email}</TD>
                  <TD>
                    <Badge variant={u.role === 'admin' ? 'default' : 'secondary'}>
                      {u.role}
                    </Badge>
                  </TD>
                  <TD>{u.totalChats || 0}</TD>
                  <TD className="text-gray-600">
                    {new Date(u.createdAt).toLocaleDateString('es-CO')}
                  </TD>
                  <TD>
                    <Button variant="outline" size="sm" onClick={() => openAssignModal(u)}>
                      Asignar agentes
                    </Button>
                  </TD>
                </TR>
              ))}
            </tbody>
          </Table>
          {filteredUsers.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No se encontraron usuarios
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setAgentSearchTerm(''); }}>
        <div className="space-y-3">
          <div>
            <div className="text-lg font-semibold mb-2">
              Asignar agentes a {selectedUser?.email}
            </div>
            <div className="text-sm text-gray-600 mb-3">
              {selectedAgents.length} de {agents.length} agentes seleccionados
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar agentes..."
              value={agentSearchTerm}
              onChange={(e) => setAgentSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="max-h-64 overflow-y-auto space-y-2">
            {filteredAgentsForModal.map(a => {
              const isSelected = selectedAgents.includes(a.id);
              return (
                <div
                  key={a.id}
                  onClick={() => toggleAgent(a.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    isSelected
                      ? 'border-brand bg-red-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{a.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium">{a.name}</div>
                      <div className="text-sm text-gray-600">{a.description}</div>
                    </div>
                    {isSelected && (
                      <Badge variant="default">Seleccionado</Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-2 pt-2">
            <Button onClick={saveAssignment} className="flex-1">
              Guardar
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setOpen(false);
                setAgentSearchTerm('');
              }}
              className="flex-1"
            >
              Cancelar
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
