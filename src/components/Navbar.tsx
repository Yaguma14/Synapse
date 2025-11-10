"use client";
import { useChatStore } from '@/store/useChatStore';
import { cn } from '@/utils/cn';
import { Button } from './ui/button';

export function Navbar() {
  const { agents, activeAgentId, auth, logout } = useChatStore();
  const active = agents.find(a => a.id === activeAgentId);

  return (
    <header className="w-full">
      <div className="h-2 w-full bg-brand" />
      <div className={cn('flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4')}> 
        <div className="flex items-center gap-4">
          <img
            src="/ccb-logo.png"
            alt="Logo"
            className="h-8 w-auto"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/brand.svg'; }}
          />
          <div className="hidden sm:block h-6 w-px bg-gray-200" />
          <div className="text-xl" style={{ color: active?.color }}>{active?.icon}</div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs text-gray-500">Agente activo</span>
            <span className="font-semibold tracking-tight text-ccbBlack">{active?.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {auth.email && (
            <span className="text-sm text-gray-600 hidden sm:inline">{auth.email} · {auth.role}</span>
          )}
          <Button variant="outline" onClick={logout}>Logout</Button>
        </div>
      </div>
    </header>
  );
}



