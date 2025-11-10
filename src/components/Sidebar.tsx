"use client";
import { useChatStore } from '@/store/useChatStore';
import { AgentCard } from './AgentCard';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';

export function Sidebar() {
  const { agents, activeAgentId, setActiveAgent, clearAgentHistory } = useChatStore();
  const activeAgents = agents.filter(a => a.active !== false);
  const active = agents.find(a => a.id === activeAgentId);

  return (
    <aside className="flex h-full w-72 flex-col border-r border-gray-200 bg-white">
      <div className="p-3 border-b border-gray-200">
        <div className="mb-1 text-xs text-gray-500">Agentes disponibles</div>
        <div className="text-sm text-gray-700">Selecciona un agente para chatear</div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-2">
          {activeAgents.length === 0 ? (
            <div className="text-center text-sm text-gray-500 py-4">No hay agentes disponibles</div>
          ) : (
            activeAgents.map(a => (
              <AgentCard key={a.id} agent={a} active={a.id === activeAgentId} onClick={() => setActiveAgent(a.id)} />
            ))
          )}
        </div>
      </ScrollArea>
    </aside>
  );
}



