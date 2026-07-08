'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { profile, stats } from '@/data/profile';
import { Github, Linkedin, Mail, Code2, ArrowDown } from 'lucide-react';

const socialIcon = {
  github: Github,
  linkedin: Linkedin,
  hackerrank: Code2,
  email: Mail,
} as const;

export default function Hero() {
  return (
    <section id="about" className="relative pt-14 sm:pt-20 pb-16 overflow-hidden scroll-mt-24">
      <div
        className="pointer-events-none absolute inset-0 bg-grid bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
        aria-hidden
      />

      <div className="container-editor relative">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-center">
          {/* Code pane */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-xl border border-line bg-surface shadow-panel overflow-hidden">
              <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
                <span className="ml-2 font-mono text-xs text-ink-faint">About</span>
              </div>

              <div className="px-5 py-6 sm:px-8 sm:py-8 font-mono text-sm leading-relaxed">
                <p className="flex gap-4">
                  <span className="line-no">1</span>
                  <span className="text-ink-faint">{'// '}intro.ts — say hi to</span>
                </p>
                <p className="flex gap-4">
                  <span className="line-no">2</span>
                  <span>
                    <span className="text-violet">const</span> <span className="text-sky">developer</span>{' '}
                    <span className="text-ink-dim">=</span> <span className="text-ink-dim">{'{'}</span>
                  </span>
                </p>
                <p className="flex gap-4">
                  <span className="line-no">3</span>
                  <span className="pl-4">
                    name: <span className="text-gold">&apos;{profile.name}&apos;</span>,
                  </span>
                </p>
                <p className="flex gap-4">
                  <span className="line-no">4</span>
                  <span className="pl-4">
                    role: <span className="text-gold">&apos;{profile.title}&apos;</span>,
                  </span>
                </p>
                <p className="flex gap-4">
                  <span className="line-no">5</span>
                  <span className="pl-4">
                    status: <span className="text-mint">&apos;open_to_internships&apos;</span>,
                  </span>
                </p>
                <p className="flex gap-4">
                  <span className="line-no">6</span>
                  <span className="text-ink-dim">{'}'}</span>
                  <span className="ml-1 inline-block h-4 w-2 bg-gold animate-blink align-middle" aria-hidden />
                </p>
              </div>
            </div>

            <h1 className="mt-8 font-display text-fluid-hero font-semibold leading-[1.05] tracking-tight text-ink">
              {profile.heroLine}
            </h1>

            <p className="mt-5 max-w-xl text-ink-dim leading-relaxed">{profile.bioShort}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 font-mono text-sm font-medium text-canvas shadow-glow transition-transform hover:-translate-y-0.5"
              >
                View projects
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-mono text-sm text-ink-dim transition-colors hover:text-ink hover:border-ink-faint"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              {profile.socials.map((s) => {
                const Icon = socialIcon[s.key as keyof typeof socialIcon];
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink-faint transition-colors hover:text-gold hover:border-gold/40"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Photo pane */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            <div className="rounded-xl border border-line bg-surface shadow-panel overflow-hidden">
              <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
                <span className="font-mono text-xs text-ink-faint">Sharad Sharma</span>
              </div>
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/profile.jpeg"
                  alt={`${profile.name}, ${profile.title}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover grayscale-[15%] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg glass-panel px-3 py-2">
                  <span className="flex items-center gap-2 font-mono text-xs text-ink">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint/75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                    </span>
                    Available for internships
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface px-5 py-6 text-center sm:text-left">
              <div className="font-display text-2xl sm:text-3xl font-semibold text-ink">{stat.value}</div>
              <div className="mt-1 font-mono text-xs text-ink-faint">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center lg:hidden">
          <ArrowDown className="animate-bounce text-ink-faint" size={20} />
        </div>
      </div>
    </section>
  );
}
