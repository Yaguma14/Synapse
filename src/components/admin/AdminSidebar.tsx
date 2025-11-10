"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/cn';
import { useChatStore } from '@/store/useChatStore';
import { LayoutDashboard, Bot, Users, MessageSquare, Settings } from 'lucide-react';

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/agents', label: 'Agentes', icon: Bot },
  { href: '/admin/users', label: 'Usuarios', icon: Users },
  { href: '/admin/chats', label: 'Chats', icon: MessageSquare },
  { href: '/admin/settings', label: 'Configuración', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { auth } = useChatStore();

  return (
    <aside className="flex h-full w-72 flex-col bg-ccbBlack text-white">
      <div className="flex items-center gap-3 px-5 py-4 bg-white">
        <img 
          src="/ccb-logo.png" 
          alt="CCB" 
          className="h-10 w-auto"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/brand.svg'; }}
        />
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map(item => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors',
              active ? 'bg-brand text-white' : 'hover:bg-white/10'
            )}>
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-5 py-4 border-t border-white/10 text-xs text-white/80">
        <div>Administrador</div>
        <div className="truncate">{auth.email ?? 'admin@ccb.gov.co'}</div>
      </div>
    </aside>
  );
}


