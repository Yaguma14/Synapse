"use client";
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { ChatWindow } from '@/components/ChatWindow';
import { ChatHistory } from '@/components/ChatHistory';

export default function DashboardPage() {
  const { auth, checkSessionExpiration, loadAgents, loadConversations } = useChatStore();
  const router = useRouter();

  useEffect(() => {
    // Validar expiración de sesión
    checkSessionExpiration();
    
    if (!auth.isAuthenticated) {
      router.replace('/login');
    } else {
      // Cargar agentes y conversaciones del backend
      loadAgents();
      loadConversations();
    }
  }, [auth.isAuthenticated, router, checkSessionExpiration, loadAgents, loadConversations]);

  if (!auth.isAuthenticated) return null;

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-hidden">
          <ChatWindow />
        </main>
        <ChatHistory />
      </div>
    </div>
  );
}



