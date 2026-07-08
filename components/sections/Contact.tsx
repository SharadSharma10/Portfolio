'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import CommentHeader from '@/components/ui/CommentHeader';
import Reveal from '@/components/ui/Reveal';
import { profile } from '@/data/profile';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = 'Required';
    if (!form.email.trim()) next.email = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.message.trim()) next.message = 'Required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — no-op, mailto link still works
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 scroll-mt-24">
      <div className="container-editor">
        <Reveal>
          <CommentHeader
            index="06"
            fileName="Contact"
            title="Let's build something"
            description="Have an internship, project, or just want to talk shop? This opens straight in your email client — no middleman."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal delay={0.1}>
            <div className="flex flex-col gap-4 h-full">
              <div className="rounded-xl border border-line bg-surface shadow-panel p-5 sm:p-6 flex-1">
                <p className="font-mono text-xs text-ink-faint mb-4">{'// Reach me directly'}</p>
                <ul className="space-y-4">
                  <li className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3 text-sm text-ink-dim">
                      <Mail size={16} className="text-gold shrink-0" /> {profile.email}
                    </span>
                    <button
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="shrink-0 rounded-md border border-line p-1.5 text-ink-faint hover:text-ink transition-colors"
                    >
                      {copied ? <Check size={14} className="text-mint" /> : <Copy size={14} />}
                    </button>
                  </li>
                  <li className="flex items-center gap-3 text-sm text-ink-dim">
                    <Phone size={16} className="text-gold shrink-0" /> {profile.phone}
                  </li>
                  <li className="flex items-center gap-3 text-sm text-ink-dim">
                    <MapPin size={16} className="text-gold shrink-0" /> {profile.location}
                  </li>
                </ul>

                <div className="mt-6 pt-6 border-t border-line-soft">
                  <p className="font-mono text-xs text-ink-faint mb-3">{'// elsewhere'}</p>
                  <div className="flex flex-wrap gap-2">
                    {profile.socials
                      .filter((s) => s.key !== 'email')
                      .map((s) => (
                        <a
                          key={s.key}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-ink-dim hover:text-gold hover:border-gold/40 transition-colors"
                        >
                          {s.label}
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-line bg-surface shadow-panel overflow-hidden"
            >
              <div className="flex items-center gap-2 border-b border-line-soft px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
                <span className="ml-2 font-mono text-xs text-ink-faint">Contact</span>
              </div>

              <div className="px-5 py-6 sm:px-8 sm:py-8 font-mono text-sm">
                <p className="text-ink-dim">
                  <span className="text-violet">sendMessage</span>
                  <span className="text-ink-dim">{'({'}</span>
                </p>

                <div className="pl-4 space-y-4 py-3">
                  <div>
                    <label htmlFor="name" className="text-sky">
                      name:
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      placeholder="'Your name'"
                      className="mt-1.5 w-full rounded-md border border-line bg-surface-2 px-3 py-2 font-body text-ink placeholder:text-ink-faint placeholder:font-mono outline-none focus:border-gold/50 transition-colors"
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1 text-xs text-rose">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="text-sky">
                      email:
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="'you@example.com'"
                      className="mt-1.5 w-full rounded-md border border-line bg-surface-2 px-3 py-2 font-body text-ink placeholder:text-ink-faint placeholder:font-mono outline-none focus:border-gold/50 transition-colors"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-xs text-rose">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="text-sky">
                      message:
                    </label>
                    <textarea
                      id="message"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      placeholder="'What are you building / hiring for?'"
                      rows={4}
                      className="mt-1.5 w-full rounded-md border border-line bg-surface-2 px-3 py-2 font-body text-ink placeholder:text-ink-faint placeholder:font-mono outline-none focus:border-gold/50 transition-colors resize-none"
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-xs text-rose">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-ink-dim">{'})'}</p>

                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 font-mono text-sm font-medium text-canvas shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  <Send size={15} /> Send message
                </button>
                {sent && (
                  <p className="mt-3 font-body text-xs text-mint" role="status">
                    Opening your email client with this message pre-filled — hit send there to reach me.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
