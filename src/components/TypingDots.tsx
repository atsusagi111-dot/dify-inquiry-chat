/** Three animated dots shown while the AI is "typing". */
export function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-0.5" aria-label="入力中">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-full bg-pastel-400 animate-blink"
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </div>
  );
}
