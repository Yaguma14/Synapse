"use client";
import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useChatStore } from '@/store/useChatStore';

type Props = {
  onSend: (text: string) => void;
};

export function ChatInput({ onSend }: Props) {
  const [value, setValue] = useState('');
  const { isLoading } = useChatStore();

  const handleSend = () => {
    const text = value.trim();
    if (!text || isLoading) return;
    onSend(text);
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Escribe un mensaje..."
        disabled={isLoading}
      />
      <Button onClick={handleSend} disabled={isLoading || !value.trim()}>
        {isLoading ? 'Enviando...' : 'Enviar'}
      </Button>
    </div>
  );
}



