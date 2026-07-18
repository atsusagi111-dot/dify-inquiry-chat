import { useEffect, useRef } from 'react';
import type { Message } from '../types/chat';
import { ChatMessage } from './ChatMessage';
import { ExampleQuestions } from './ExampleQuestions';

interface ChatAreaProps {
  messages: Message[];
  isResponding: boolean;
  exampleQuestions: { label: string; text: string }[];
  onSelectExample: (text: string) => void;
}

export function ChatArea({
  messages,
  isResponding,
  exampleQuestions,
  onSelectExample,
}: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest message whenever the list grows.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isResponding]);

  // Show suggestion chips only before the user has sent anything.
  const showExamples = messages.length === 1 && messages[0].sender === 'ai';

  return (
    <div className="scrollbar-pink min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6 sm:py-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:gap-5">
        {messages.map((m, i) => (
          <ChatMessage
            key={m.id}
            message={m}
            typing={isResponding && i === messages.length - 1 && m.sender === 'ai' && m.text === ''}
          />
        ))}

        {showExamples && (
          <div className="ml-11.5 mt-1 animate-fade-in sm:ml-13">
            <ExampleQuestions
              questions={exampleQuestions}
              disabled={isResponding}
              onSelect={onSelectExample}
            />
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
