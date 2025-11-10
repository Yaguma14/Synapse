"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useChatStore } from '@/store/useChatStore';

export default function Home() {
  const { auth, checkSessionExpiration } = useChatStore();
  const router = useRouter();

  useEffect(() => {
    // Validar si la sesión expiró antes de redirigir
    checkSessionExpiration();
    
    if (!auth.isAuthenticated) {
      router.replace('/login');
    } else if (auth.role === 'admin') {
      router.replace('/admin');
    } else {
      router.replace('/dashboard');
    }
  }, [auth.isAuthenticated, auth.role, router, checkSessionExpiration]);

  return null;
}



