import { useState, type KeyboardEvent } from 'react';
import { SendHorizontal } from 'lucide-react';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');

  const submit = () => {
    if (!value.trim() || disabled) return;
    onSend(value);
    setValue('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter to send, Shift+Enter for a newline.
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="shrink-0 border-t border-pastel-100 bg-white/90 px-3 py-3 backdrop-blur sm:px-6 sm:py-4">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-end gap-2 rounded-3xl border border-pastel-200 bg-pastel-50 p-2 shadow-soft transition focus-within:border-pastel-300 focus-within:bg-white sm:gap-3 sm:p-2.5">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="例：有給休暇は何日ありますか？"
            disabled={disabled}
            aria-label="質問を入力"
            className="max-h-32 min-h-[2.5rem] flex-1 resize-none bg-transparent px-3 py-2 text-sm text-gray-700 placeholder:text-pastel-400 focus:outline-none disabled:opacity-60 sm:text-[0.95rem]"
          />
          <button
            type="button"
            onClick={submit}
            disabled={disabled || !value.trim()}
            aria-label="送信"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pastel-300 to-pastel-400 text-white shadow-soft transition hover:from-pastel-400 hover:to-pastel-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:from-pastel-300 disabled:hover:to-pastel-400 active:scale-95"
          >
            <SendHorizontal className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>
        <p className="mt-1.5 hidden text-center text-[0.7rem] text-pastel-400 sm:block">
          Enterで送信 ・ Shift + Enterで改行
        </p>
      </div>
    </div>
  );
}
