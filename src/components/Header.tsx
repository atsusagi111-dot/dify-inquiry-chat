import { Bot, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
}

export function Header({ onReset }: HeaderProps) {
  return (
    <header className="relative shrink-0 border-b border-pastel-100 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pastel-200 to-pastel-300 text-white shadow-soft sm:h-12 sm:w-12">
          <Bot className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} />
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg font-bold text-gray-800 sm:text-xl">
            社内問い合わせAI
          </h1>
          <p className="mt-0.5 truncate text-xs text-pastel-500 sm:text-sm">
            就業規則や社内ルールについてお気軽にご質問ください
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          aria-label="チャットをリセット"
          title="チャットをリセット"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-pastel-400 transition hover:bg-pastel-100 hover:text-pastel-600 active:scale-95"
        >
          <RefreshCw className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>
    </header>
  );
}
