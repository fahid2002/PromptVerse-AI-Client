import Link from 'next/link';
import { Sparkles, Github, Linkedin } from 'lucide-react';

// Modern X logo (replaces the legacy bird icon, per UI design requirements)
function XLogo({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="theme-surface border-t border-ink mt-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl border-2 border-ink bg-[var(--lime)] text-[#0c1020]">
              <Sparkles size={18} strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-extrabold">PromptGrid AI</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm muted">
            A community-driven marketplace for discovering, sharing, and selling high-quality AI prompts.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-black uppercase tracking-wide">Platform</h4>
          <ul className="mt-4 space-y-2 text-sm muted">
            <li><Link href="/all-prompts" className="hover:text-[var(--purple)]">All Prompts</Link></li>
            <li><Link href="/pricing" className="hover:text-[var(--purple)]">Premium Pricing</Link></li>
            <li><Link href="/dashboard" className="hover:text-[var(--purple)]">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-black uppercase tracking-wide">Account</h4>
          <ul className="mt-4 space-y-2 text-sm muted">
            <li><Link href="/login" className="hover:text-[var(--purple)]">Login</Link></li>
            <li><Link href="/register" className="hover:text-[var(--purple)]">Register</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-black uppercase tracking-wide">Connect</h4>
          <div className="mt-4 flex gap-3">
            <a href="#" aria-label="GitHub" className="btn-outline grid h-9 w-9 place-items-center rounded-full">
              <Github size={16} />
            </a>
            <a href="#" aria-label="X" className="btn-outline grid h-9 w-9 place-items-center rounded-full">
              <XLogo size={15} />
            </a>
            <a href="#" aria-label="LinkedIn" className="btn-outline grid h-9 w-9 place-items-center rounded-full">
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ink px-5 py-5 text-center text-xs muted">
        © {new Date().getFullYear()} PromptGrid AI. All rights reserved.
      </div>
    </footer>
  );
}
