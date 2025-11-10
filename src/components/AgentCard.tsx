"use client";
import { Agent } from '@/utils/agents';
import { cn } from '@/utils/cn';

type Props = {
  agent: Agent;
  active?: boolean;
  onClick?: () => void;
};

export function AgentCard({ agent, active, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full rounded-lg border p-3 text-left transition-colors bg-white',
        active ? 'border-brand bg-brand/5' : 'border-gray-200 hover:bg-gray-50'
      )}
    >
      <div className="flex items-center gap-3">
        <div className="text-xl" style={{ color: agent.color }}>{agent.icon}</div>
        <div className="flex-1">
          <div className="font-medium leading-tight">{agent.name}</div>
          <div className="text-xs text-white/60 leading-tight line-clamp-2">{agent.description}</div>
        </div>
      </div>
    </button>
  );
}



