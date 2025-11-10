"use client";
import { ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useChatStore } from '@/store/useChatStore';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminNavbar } from '@/components/admin/AdminNavbar';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { auth, checkSessionExpiration } = useChatStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Validar expiración de sesión en cada navegación
    checkSessionExpiration();
    
    if (!auth.isAuthenticated) router.replace('/login');
    else if (auth.role !== 'admin') router.replace('/dashboard');
  }, [auth.isAuthenticated, auth.role, router, pathname, checkSessionExpiration]);

  if (!auth.isAuthenticated || auth.role !== 'admin') return null;

  return (
    <div className="flex h-dvh overflow-hidden">
      <AdminSidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="h-2 w-full bg-brand" />
        <AdminNavbar />
        <main className="flex-1 bg-grayLight p-4 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}


