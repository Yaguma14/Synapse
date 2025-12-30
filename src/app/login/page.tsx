"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useChatStore } from '@/store/useChatStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const { auth, login, register } = useChatStore();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (auth.isAuthenticated) {
      if (auth.role === 'admin') router.replace('/admin');
      else router.replace('/dashboard');
    }
  }, [auth.isAuthenticated, auth.role, router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    let ok = false;
    if (mode === 'login') ok = await login(email, password);
    else ok = await register(email, password);
    if (!ok) setError('Credenciales inválidas. Por favor, verifica tu email y contraseña.');
  };

  return (
    <div className="flex h-dvh items-center justify-center">
      <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-soft">
        <div className="mb-6 text-center">
          <div className="text-2xl font-semibold text-ccbBlack">Multi-Agent Chat</div>
          <div className="text-sm text-gray-600">{mode === 'login' ? 'Inicia sesión' : 'Crea tu cuenta'}</div>
        </div>
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm text-gray-700">Email</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-700">Contraseña</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {error && <div className="text-sm text-red-600">{error}</div>}
          <Button type="submit" className="w-full">{mode === 'login' ? 'Entrar' : 'Registrarse'}</Button>
        </form>
        <div className="mt-4 text-center text-sm text-gray-600">
          {mode === 'login' ? (
            <button className="underline" onClick={() => setMode('register')}>Crear cuenta</button>
          ) : (
            <button className="underline" onClick={() => setMode('login')}>Ya tengo cuenta</button>
          )}
        </div>
      </div>
    </div>
  );
}



