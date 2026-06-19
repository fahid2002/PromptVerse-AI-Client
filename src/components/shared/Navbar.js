'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Menu, X, Sparkles, Sun, Moon, LayoutDashboard, LogOut } from 'lucide-react';
import useAuth from '@/libs/useAuth';
import { useTheme } from './ThemeProvider';
import { navLinks } from '@/data/siteConfig';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/');
  };

  return (
    <header className="nav-blur sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl border-2 border-ink bg-[var(--lime)] text-[#0c1020]">
            <Sparkles size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">PromptVerse AI</span>
        </Link>

        <nav className="hidden items-center gap-7 font-display text-sm font-semibold md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link hover:text-[var(--purple)]">
              {link.label}
            </Link>
          ))}
          {isAuthenticated && (
            <Link href="/dashboard" className="nav-link hover:text-[var(--purple)]">
              Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="btn-outline grid h-10 w-10 place-items-center rounded-full"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {isAuthenticated ? (
            <>
              <Link href="/dashboard" className="btn-outline flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-black">
                <LayoutDashboard size={16} /> Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-lime flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-black">
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-outline rounded-2xl px-4 py-2 text-sm font-black">
                Login
              </Link>
              <Link href="/register" className="btn-lime rounded-2xl px-4 py-2 text-sm font-black">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          className="grid h-10 w-10 place-items-center md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="theme-surface border-t border-ink px-5 pb-5 md:hidden">
          <nav className="flex flex-col gap-3 pt-4 font-display text-sm font-semibold">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
            {isAuthenticated && (
              <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                Dashboard
              </Link>
            )}
            <button onClick={toggleTheme} className="flex items-center gap-2 text-left">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />} Toggle Theme
            </button>
            {isAuthenticated ? (
              <button onClick={handleLogout} className="btn-lime rounded-2xl px-4 py-2 text-center font-black">
                Logout
              </button>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link href="/login" className="btn-outline flex-1 rounded-2xl px-4 py-2 text-center font-black">
                  Login
                </Link>
                <Link href="/register" className="btn-lime flex-1 rounded-2xl px-4 py-2 text-center font-black">
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
