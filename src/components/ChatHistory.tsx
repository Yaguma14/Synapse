"use client";
import { useChatStore } from '@/store/useChatStore';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';
import { Plus, Trash2, MessageSquare } from 'lucide-react';
import { cn } from '@/utils/cn';

export function ChatHistory() {
  const { 
    activeAgentId, 
    activeConversationId, 
    getAgentConversations, 
    createConversation, 
    setActiveConversation,
    deleteConversation 
  } = useChatStore();
  
  const conversations = getAgentConversations(activeAgentId);

  const handleNewChat = () => {
    createConversation(activeAgentId);
  };

  return (
    <aside className="flex h-full w-80 flex-col border-l border-gray-200 bg-white">
      <div className="p-3 border-b border-gray-200">
        <div className="mb-2 text-xs text-gray-500">Historial de conversaciones</div>
        <Button 
          onClick={handleNewChat}
          className="w-full"
          size="sm"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nueva conversación
        </Button>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {conversations.length === 0 ? (
            <div className="text-center text-sm text-gray-500 py-8">
              <MessageSquare className="h-8 w-8 mx-auto mb-2 text-gray-400" />
              <p>No hay conversaciones</p>
              <p className="text-xs mt-1">Inicia una nueva</p>
            </div>
          ) : (
            conversations.map(conv => (
              <div
                key={conv.id}
                className={cn(
                  'group relative rounded-lg border p-3 cursor-pointer transition-colors',
                  activeConversationId === conv.id 
                    ? 'border-brand bg-brand/5' 
                    : 'border-gray-200 hover:bg-gray-50'
                )}
                onClick={() => setActiveConversation(conv.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-ccbBlack truncate">
                      {conv.title}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {conv.messages.length} mensajes
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {new Date(conv.updatedAt).toLocaleDateString('es-ES', { 
                        day: 'numeric', 
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('¿Eliminar esta conversación?')) {
                        deleteConversation(conv.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 rounded"
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </aside>
  );
}

