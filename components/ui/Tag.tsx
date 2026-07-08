export default function Tag({ children, tone = 'default' }: { children: React.ReactNode; tone?: 'default' | 'gold' | 'violet' }) {
  const toneClasses = {
    default: 'border-line text-ink-dim bg-surface-2',
    gold: 'border-gold/30 text-gold bg-gold/10',
    violet: 'border-violet/30 text-violet bg-violet/10',
  }[tone];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs ${toneClasses}`}
    >
      {children}
    </span>
  );
}
