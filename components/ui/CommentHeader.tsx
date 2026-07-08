type CommentHeaderProps = {
  index: string;
  fileName: string;
  title: string;
  description?: string;
};

export default function CommentHeader({ index, fileName, title, description }: CommentHeaderProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <div className="flex items-center gap-3 font-mono text-xs sm:text-sm text-ink-faint">
        <span className="text-gold">{index}</span>
        <span className="h-px flex-1 max-w-8 bg-line" aria-hidden />
        <span>{fileName}</span>
      </div>
      <h2 className="mt-4 font-display text-fluid-h2 font-semibold tracking-tight text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-xl font-body text-ink-dim leading-relaxed">{description}</p>
      )}
    </div>
  );
}
