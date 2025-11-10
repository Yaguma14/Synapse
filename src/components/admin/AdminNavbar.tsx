"use client";
import { Bell, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useChatStore } from '@/store/useChatStore';

export function AdminNavbar() {
  const { auth, logout } = useChatStore();
  const initial = auth.email?.[0]?.toUpperCase() ?? 'A';
  return (
    <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand">
          <LayoutGrid className="h-6 w-6 text-white" />
        </div>
        <div className="font-semibold text-ccbBlack">Panel de Administración</div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 hover:bg-gray-100">
          <Bell className="h-5 w-5 text-ccbBlack" />
          <span className="absolute -right-0.5 -top-0.5 inline-flex h-2 w-2 rounded-full bg-brand" />
        </button>
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gray-100 text-ccbBlack font-medium">
            {initial}
          </div>
          <span className="hidden sm:block text-sm text-gray-600">{auth.email ?? 'admin@ccb.gov.co'}</span>
        </div>
        <Button variant="outline" onClick={logout}>Salir</Button>
      </div>
    </header>
  );
}


