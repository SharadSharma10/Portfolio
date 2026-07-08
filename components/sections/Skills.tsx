import CommentHeader from '@/components/ui/CommentHeader';
import Reveal from '@/components/ui/Reveal';
import { skillGroups } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container-editor">
        <Reveal>
          <CommentHeader
            index="02"
            fileName="Skills"
            title="What I actually work with"
            description="Not a decorative cloud of logos — this is the real stack behind every project below."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-xl border border-line bg-surface shadow-panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
              <span className="ml-2 font-mono text-xs text-ink-faint">Skills</span>
            </div>

            <div className="px-5 py-6 sm:px-8 sm:py-8 font-mono text-sm leading-loose overflow-x-auto">
              <div>
                <span className="text-ink-dim">{'{'}</span>
              </div>
              {skillGroups.map((group, gi) => (
                <div key={group.key} className="pl-4">
                  <span className="text-sky">&quot;{group.label}&quot;</span>
                  <span className="text-ink-dim">: [</span>
                  <div className="pl-4 flex flex-wrap gap-x-2">
                    {group.items.map((item, i) => (
                      <span key={item}>
                        <span className="text-gold">&quot;{item}&quot;</span>
                        {i < group.items.length - 1 && <span className="text-ink-dim">,</span>}
                      </span>
                    ))}
                  </div>
                  <span className="text-ink-dim">]{gi < skillGroups.length - 1 ? ',' : ''}</span>
                </div>
              ))}
              <div>
                <span className="text-ink-dim">{'}'}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
