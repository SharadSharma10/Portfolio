import CommentHeader from '@/components/ui/CommentHeader';
import Reveal from '@/components/ui/Reveal';
import { journey } from '@/data/journey';

export default function Journey() {
  return (
    <section id="journey" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container-editor">
        <Reveal>
          <CommentHeader
            index="04"
            fileName="Journey"
            title="Education & how I got here"
            description="No formal work history yet — this is the timeline of study and self-directed building that got me ready for one."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-xl border border-line bg-surface shadow-panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
              <span className="ml-2 font-mono text-xs text-ink-faint"> My Journey</span>
            </div>

            <div className="divide-y divide-line-soft">
              {journey.map((entry, i) => (
                <div key={entry.title} className="flex flex-col sm:flex-row gap-2 sm:gap-8 px-5 py-6 sm:px-8">
                  <div className="sm:w-40 shrink-0 font-mono text-xs text-gold pt-1">{entry.period}</div>
                  <div className="flex-1">
                    <div className="font-mono text-xs text-ink-faint">
                      - <span className="text-sky">Title:</span> <span className="text-ink">{entry.title}</span>
                    </div>
                    <div className="mt-1 font-mono text-xs text-ink-faint">
                      &nbsp;&nbsp;<span className="text-sky">Place:</span> {entry.place}
                    </div>
                    <p className="mt-3 text-sm text-ink-dim leading-relaxed max-w-2xl">{entry.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
