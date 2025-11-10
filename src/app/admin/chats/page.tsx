"use client";
import chatsData from '@/data/chats.json';
import usersData from '@/data/users.json';
import agentsData from '@/data/agents.json';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, THead, TR, TH, TD } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { useState, useMemo } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

type ChatWithDetails = typeof chatsData[number] & {
  userName?: string;
  agentName?: string;
};

export default function AdminChatsPage() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<typeof chatsData[number] | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const chatsWithDetails: ChatWithDetails[] = useMemo(() => {
    return chatsData.map(c => ({
      ...c,
      userName: usersData.find(u => u.id === c.userId)?.name,
      agentName: agentsData.find(a => a.id === c.agentId)?.name,
    }));
  }, []);

  const filteredChats = useMemo(() => {
    if (!searchTerm.trim()) return chatsWithDetails;
    const term = searchTerm.toLowerCase();
    return chatsWithDetails.filter(c => 
      c.userName?.toLowerCase().includes(term) ||
      c.agentName?.toLowerCase().includes(term) ||
      c.lastMessage.toLowerCase().includes(term) ||
      usersData.find(u => u.id === c.userId)?.email.toLowerCase().includes(term)
    );
  }, [chatsWithDetails, searchTerm]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold text-ccbBlack">Chats</div>
            <div className="text-sm text-gray-500">{filteredChats.length} de {chatsWithDetails.length} conversaciones</div>
          </div>
        </div>
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input 
            type="text"
            placeholder="Buscar por usuario, agente, email o mensaje..."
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
              <TH>Usuario</TH>
              <TH>Agente</TH>
              <TH>Último mensaje</TH>
              <TH>Fecha</TH>
              <TH></TH>
            </TR>
          </THead>
          <tbody>
            {filteredChats.length === 0 ? (
              <TR>
                <TD colSpan={5} className="text-center text-gray-500 py-8">
                  No se encontraron chats que coincidan con "{searchTerm}"
                </TD>
              </TR>
            ) : (
              filteredChats.map(c => {
                const user = usersData.find(u => u.id === c.userId);
                const agent = agentsData.find(a => a.id === c.agentId);
                return (
                  <TR key={c.id}>
                    <TD className="font-medium">
                      <div>{user?.name}</div>
                      <div className="text-xs text-gray-500">{user?.email}</div>
                    </TD>
                    <TD className="text-gray-600">{agent?.name}</TD>
                    <TD className="text-gray-600 max-w-xs truncate">{c.lastMessage}</TD>
                    <TD className="text-gray-600">{new Date(c.createdAt).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}</TD>
                    <TD className="text-right"><Button size="sm" onClick={() => { setSelected(c); setOpen(true); }}>Ver</Button></TD>
                  </TR>
                );
              })
            )}
          </tbody>
        </Table>
      </CardContent>

      <Dialog open={open} onOpenChange={setOpen} title={`Historial del chat #${selected?.id ?? ''}`} footer={<Button onClick={() => setOpen(false)}>Cerrar</Button>}>
        <div className="space-y-2 text-sm">
          <div className="text-gray-700">Por ahora mostramos un resumen simulado del historial.</div>
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
            <p><strong>Usuario:</strong> {usersData.find(u => u.id === selected?.userId)?.name}</p>
            <p><strong>Agente:</strong> {agentsData.find(a => a.id === selected?.agentId)?.name}</p>
            <p><strong>Último:</strong> {selected?.lastMessage}</p>
          </div>
        </div>
      </Dialog>
    </Card>
  );
}


