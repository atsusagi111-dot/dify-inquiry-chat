import { MessageCircle } from 'lucide-react';
import type { ExampleQuestion } from '../types/chat';

interface ExampleQuestionsProps {
  questions: ExampleQuestion[];
  /** Disabled while the AI is mid-reply. */
  disabled?: boolean;
  onSelect: (text: string) => void;
}

export function ExampleQuestions({ questions, disabled, onSelect }: ExampleQuestionsProps) {
  return (
    <div className="flex flex-wrap gap-2 px-1">
      {questions.map((q) => (
        <button
          key={q.text}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(q.text)}
          className="group inline-flex items-center gap-1.5 rounded-full border border-pastel-200 bg-white px-3.5 py-2 text-xs font-medium text-pastel-600 shadow-bubble transition hover:border-pastel-300 hover:bg-pastel-100 hover:text-pastel-600 disabled:cursor-not-allowed disabled:opacity-50 active:scale-95 sm:text-sm"
        >
          <MessageCircle className="h-3.5 w-3.5 text-pastel-400 transition group-hover:text-pastel-500" />
          {q.label}
        </button>
      ))}
    </div>
  );
}
