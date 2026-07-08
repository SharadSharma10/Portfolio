'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, ExternalLink, ChevronDown } from 'lucide-react';
import Tag from '@/components/ui/Tag';
import { projectIconMap } from '@/components/ui/ProjectIcons';
import type { Project } from '@/data/projects';

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const Icon = projectIconMap[project.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-xl border border-line bg-surface shadow-panel overflow-hidden flex flex-col"
    >
      <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
        <span className="ml-2 font-mono text-xs text-ink-faint truncate">{project.fileName}</span>
      </div>

      <div className="relative h-36 bg-surface-2 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-grid bg-[size:22px_22px] opacity-40 transition-transform duration-700 group-hover:scale-110"
          aria-hidden
        />
        <Icon className="relative h-20 w-auto transition-transform duration-500 group-hover:scale-105" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold text-ink">{project.name}</h3>
        <p className="mt-2 text-sm text-ink-dim leading-relaxed">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-5 flex w-full items-center justify-between border-t border-line-soft pt-4 font-mono text-xs text-ink-faint hover:text-ink-dim transition-colors"
        >
          <span>{open ? 'Hide details' : 'Challenge & what I learned'}</span>
          <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-3 pt-4 text-sm">
                <p>
                  <span className="font-mono text-xs text-rose">{'// challenge'}</span>
                  <br />
                  <span className="text-ink-dim leading-relaxed">{project.challenge}</span>
                </p>
                <p>
                  <span className="font-mono text-xs text-mint">{'// learned'}</span>
                  <br />
                  <span className="text-ink-dim leading-relaxed">{project.learning}</span>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 flex items-center gap-3 pt-1">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-2 font-mono text-xs text-ink-dim transition-colors hover:text-ink hover:border-ink-faint"
          >
            <Github size={14} /> Code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-gold/30 bg-gold/10 px-3 py-2 font-mono text-xs text-gold transition-colors hover:bg-gold/20"
            >
              <ExternalLink size={14} /> Live
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
