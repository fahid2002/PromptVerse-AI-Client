'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard, PlusCircle, FileText, Bookmark, Star, User,
  Users, ShieldCheck, CreditCard, Flag, BarChart2, LogOut, Sparkles, X
} from 'lucide-react';
import useAuth from '@/libs/useAuth';
import { dashboardRoutes } from '@/data/siteConfig';
import Image from 'next/image';

const ICON_MAP = {
  overview: LayoutDashboard, add: PlusCircle, myPrompts: FileText,
  saved: Bookmark, reviews: Star, profile: User,
  users: Users, prompts: ShieldCheck, payments: CreditCard,
  reports: Flag, analytics: BarChart2,
};

export default function DashboardSidebar({ onClose }) {
  const { user, role } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const routes = dashboardRoutes[role] || dashboardRoutes.user;

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/');
  };

  return (
    <aside className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ink p-5">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl border-2 border-ink bg-[var(--lime)]">
            <Sparkles size={15} color="#0c1020" strokeWidth={2.5} />
          </span>
          <span className="font-display text-sm font-extrabold">PromptGrid AI</span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="btn-outline grid h-8 w-8 place-items-center rounded-full lg:hidden">
            <X size={16} />
          </button>
        )}
      </div>

      {/* User profile */}
      <div className="border-b border-ink p-5">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-ink bg-gradient-to-br from-[var(--purple)] to-[var(--cyan)]">
            {user?.image ? (
              <Image src={user.image} alt={user.name} fill className="object-cover" />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center font-display font-black text-white">
                {user?.name?.[0]?.toUpperCase()}
              </span>
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-black">{user?.name}</p>
            <p className="truncate text-xs muted">{user?.email}</p>
            <span className="mini-badge mt-1 inline-block capitalize">{role}</span>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto p-3">
        {routes.map(({ key, label, href }) => {
          const Icon = ICON_MAP[key] || FileText;
          const active = pathname === href;
          return (
            <Link
              key={key}
              href={href}
              onClick={onClose}
              className={`mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black transition-all ${
                active
                  ? 'bg-[var(--lime)] text-[#0c1020] border-2 border-ink shadow-[4px_4px_0_var(--line)]'
                  : 'hover:bg-[var(--purple)]/10 hover:text-[var(--purple)]'
              }`}
            >
              <Icon size={17} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t border-ink p-4">
        <button
          onClick={handleLogout}
          className="btn-outline flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-black"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
}
