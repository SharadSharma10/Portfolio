import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-line-soft py-10">
      <div className="container-editor flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-ink-faint">
        <p>
          <span className="text-ink-dim">{'</'}
          {profile.name}{'>'}</span>
        </p>
        <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
