'use client';

import { useEffect, useState } from 'react';


const TABS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function EditorTabs() {
  const [active, setActive] = useState('about');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = TABS.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-xl">
      <div className="container-editor">
        {/* window chrome */}
        <div className="flex h-11 items-center gap-2 border-b border-line-soft">
          <span className="h-2.5 w-2.5 rounded-full bg-rose/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-gold/70" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-mint/70" aria-hidden />
          <span className="ml-3 font-mono text-xs text-ink-faint"><h3 className="font-mono text-xs text-ink-faint hover:text-white  hover:bg-surface/50 transition-colors">Sharad-Sharma</h3></span>
        </div>

        {/* tabs */}
        <nav className="flex items-center justify-between" aria-label="Primary">
          <div className="hidden sm:flex items-stretch overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => scrollTo(tab.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative flex items-center gap-2 whitespace-nowrap border-r border-line px-4 py-3 font-mono text-sm transition-colors ${
                    isActive ? 'bg-surface text-ink' : 'text-ink-faint hover:text-white hover:bg-surface/50'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-gold' : 'bg-transparent'}`}
                    aria-hidden
                  />
                  {tab.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-px h-[2px] bg-gold" aria-hidden />
                  )}
                </button>
              );
            })}
          </div>

          {/* mobile */}
          <div className="flex sm:hidden w-full items-center justify-between py-2">
            <span className="font-mono text-sm text-ink">{TABS.find((t) => t.id === active)?.label}</span>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-ink-dim"
            >
              {menuOpen ? 'close' : 'menu'}
            </button>
          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex shrink-0 items-center gap-2 border-l border-line px-4 py-3 font-mono text-sm text-gold hover:text-white hover:bg-surface/50 transition-colors"
          >
           Resume ↗
          </a>
        </nav>

        {menuOpen && (
          <div className="sm:hidden flex flex-col border-t border-line-soft pb-3">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollTo(tab.id)}
                className={`px-1 py-3 text-left font-mono text-sm border-b border-line-soft hover:text-white ${
                  active === tab.id ? 'text-gold' : 'text-ink-dim'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-1 py-3 font-mono text-sm text-gold hover:text-white">
              resume.pdf ↗
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
