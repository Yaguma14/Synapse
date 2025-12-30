"use client";
import { useEffect, useRef } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { ScrollArea } from './ui/scroll-area';
import { MessageBubble } from './MessageBubble';
import { ChatInput } from './ChatInput';

export function ChatWindow() {
  const { activeConversationId, conversations, sendMessage, isLoading } = useChatStore();
  const activeConv = conversations.find(c => c.id === activeConversationId);
  const messages = activeConv?.messages ?? [];
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, activeConversationId]);

  return (
    <div className="flex h-full flex-col">
      <ScrollArea className="flex-1 bg-gray-50">
        <div className="mx-auto max-w-3xl p-4 space-y-3">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 py-16">
              <div className="text-4xl mb-4">💬</div>
              <div className="text-lg font-medium mb-2">Inicia una conversación</div>
              <div className="text-sm">Escribe un mensaje para comenzar</div>
            </div>
          ) : (
            messages.map(m => (
              <MessageBubble key={m.id} message={m} />
            ))
          )}
          {isLoading && (
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <div className="animate-spin h-4 w-4 border-2 border-brand border-t-transparent rounded-full"></div>
              <span>Enviando mensaje...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>
      <div className="mx-auto w-full max-w-3xl p-4 bg-white">
        <ChatInput onSend={(text) => sendMessage(text)} />
      </div>
    </div>
  );
}



