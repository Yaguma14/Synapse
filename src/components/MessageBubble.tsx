import { Message } from '@/store/useChatStore';
import { cn } from '@/utils/cn';

export function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user';
  return (
    <div className={cn('flex w-full', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[85%] rounded-lg px-4 py-2 text-sm shadow-soft',
          isUser ? 'bg-brand text-white' : 'bg-gray-100 text-ccbBlack'
        )}
      >
        {message.content}
      </div>
    </div>
  );
}



