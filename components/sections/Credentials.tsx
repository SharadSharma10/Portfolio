import CommentHeader from '@/components/ui/CommentHeader';
import Reveal from '@/components/ui/Reveal';

const blocks = [
  {
    file: 'certifications.ts',
    todo: 'add certifications here',
    body: 'Certifications will show up here once earned — course completions, technical certs, or platform badges.',
  },
  {
    file: 'achievements.ts',
    todo: 'add achievements here',
    body: 'Hackathon wins, competitive programming milestones, and other notable results will live here.',
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="py-20 sm:py-28 scroll-mt-24 bg-surface/30 border-y border-line-soft">
      <div className="container-editor">
        <Reveal>
          <CommentHeader
            index="05"
            fileName="Credentials"
            title="Certifications & achievements"
            description="Empty for now, on purpose — this section is wired up and ready the moment there's something real to add."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {blocks.map((block, i) => (
            <Reveal key={block.file} delay={i * 0.1}>
              <div className="rounded-xl border border-dashed border-line bg-surface/60 h-full overflow-hidden">
                <div className="flex items-center gap-2 border-b border-dashed border-line px-4 py-2.5">
                  <span className="font-mono text-xs text-ink-faint">{block.file}</span>
                </div>
                <div className="px-5 py-8 sm:px-6 font-mono text-sm">
                  <p className="text-ink-faint">{'// TODO: '}{block.todo}</p>
                  <p className="mt-3 font-body text-sm text-ink-dim leading-relaxed max-w-sm">{block.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
