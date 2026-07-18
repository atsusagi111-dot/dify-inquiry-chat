import { Bot, User } from 'lucide-react';
import type { Message } from '../types/chat';
import { TypingDots } from './TypingDots';

interface ChatMessageProps {
  message: Message;
  /** When true and message has empty text, show typing dots instead. */
  typing?: boolean;
}

export function ChatMessage({ message, typing }: ChatMessageProps) {
  const isAI = message.sender === 'ai';

  if (isAI) {
    return (
      <div className="flex animate-bubble-in items-start gap-2.5 sm:gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pastel-200 to-pastel-300 text-white shadow-bubble sm:h-10 sm:w-10">
          <Bot className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
        </div>
        <div className="max-w-[78%] sm:max-w-[75%]">
          <div className="rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap text-gray-700 shadow-bubble sm:text-[0.95rem]">
            {typing ? <TypingDots /> : message.text}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex animate-bubble-in items-start justify-end gap-2.5 sm:gap-3">
      <div className="max-w-[78%] sm:max-w-[75%]">
        <div className="rounded-2xl rounded-tr-md bg-gradient-to-br from-pastel-300 to-pastel-400 px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap text-white shadow-bubble sm:text-[0.95rem]">
          {message.text}
        </div>
      </div>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pastel-100 text-pastel-500 shadow-bubble sm:h-10 sm:w-10">
        <User className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
      </div>
    </div>
  );
}
