"use client";
import { useMemo, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, THead, TR, TH, TD } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { adminAPI } from '@/services/adminAPI';

type Chat = {
  id: number;
  userId: number;
  agentId: number;
  title: string;
  messages: any[];
  createdAt: string;
  updatedAt: string;
  agent?: {
    name: string;
    icon: string;
    color: string;
  };
  user?: {
    email: string;
    role: string;
  };
};

export default function AdminChatsPage() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getChats();
      if (response.success) {
        setChats(response.data);
      }
    } catch (error) {
      console.error('Error loading chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredChats = useMemo(() => {
    if (!searchTerm.trim()) return chats;
    const term = searchTerm.toLowerCase();
    return chats.filter(c => 
      c.title.toLowerCase().includes(term) ||
      (c.agent?.name || '').toLowerCase().includes(term) ||
      (c.user?.email || '').toLowerCase().includes(term)
    );
  }, [chats, searchTerm]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-brand border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando conversaciones...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div>
            <div className="text-lg font-semibold text-ccbBlack">Conversaciones</div>
            <div className="text-sm text-gray-600">{filteredChats.length} conversaciones</div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar por título, agente o usuario..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Table>
            <THead>
              <TR>
                <TH>Título</TH>
                <TH>Usuario</TH>
                <TH>Agente</TH>
                <TH>Mensajes</TH>
                <TH>Última actualización</TH>
              </TR>
            </THead>
            <tbody>
              {filteredChats.map(c => (
                <TR key={c.id}>
                  <TD className="font-medium">{c.title}</TD>
                  <TD className="text-gray-600">{c.user?.email || `Usuario #${c.userId}`}</TD>
                  <TD>
                    <div className="flex items-center gap-2">
                      <span>{c.agent?.icon || '🤖'}</span>
                      <span>{c.agent?.name || `Agente #${c.agentId}`}</span>
                    </div>
                  </TD>
                  <TD>
                    <Badge variant="secondary">{c.messages?.length || 0}</Badge>
                  </TD>
                  <TD className="text-sm text-gray-600">{formatDate(c.updatedAt)}</TD>
                </TR>
              ))}
            </tbody>
          </Table>
          {filteredChats.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              {searchTerm ? 'No se encontraron conversaciones' : 'No hay conversaciones aún'}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
