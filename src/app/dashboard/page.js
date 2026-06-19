'use client';
import { useEffect, useState } from 'react';
import { FileText, Copy, Bookmark, Star, Crown, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="soft-card flex items-center gap-4 rounded-[1.5rem] p-5">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-ink" style={{ background: color, color: '#0c1020' }}>
        <Icon size={22} strokeWidth={2.5} />
      </div>
      <div>
        <p className="text-2xl font-black font-display">{value ?? '—'}</p>
        <p className="text-xs muted font-bold">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user, role, subscription } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user?.email) return;
    if (role === 'creator' || role === 'admin') {
      const url = role === 'admin' ? '/analytics/admin' : `/analytics/creator/${user.email}`;
      axiosInstance.get(url).then((r) => setStats(r.data)).catch(() => {});
    }
  }, [user, role]);

  const isCreator = role === 'creator';
  const isAdmin = role === 'admin';

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-black">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="mt-1 muted text-sm capitalize">{role} Dashboard</p>
        </div>

        {/* Stat cards */}
        {stats && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {isAdmin && <>
              <StatCard icon={FileText} label="Total Users" value={stats.totalUsers} color="var(--lime)" />
              <StatCard icon={FileText} label="Total Prompts" value={stats.totalPrompts} color="var(--purple)" />
              <StatCard icon={Star} label="Total Reviews" value={stats.totalReviews} color="var(--pink)" />
              <StatCard icon={Copy} label="Total Copies" value={stats.totalCopies} color="var(--cyan)" />
            </>}
            {isCreator && <>
              <StatCard icon={FileText} label="My Prompts" value={stats.totalPrompts} color="var(--lime)" />
              <StatCard icon={Copy} label="Total Copies" value={stats.totalCopies} color="var(--purple)" />
              <StatCard icon={Bookmark} label="Total Bookmarks" value={stats.totalBookmarks} color="var(--cyan)" />
            </>}
          </div>
        )}

        {/* Creator chart */}
        {isCreator && stats?.copiesPerPrompt?.length > 0 && (
          <div className="hard-card rounded-[2rem] p-6">
            <h2 className="font-display text-lg font-black mb-5">Copies per Prompt</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats.copiesPerPrompt.slice(0, 8)}>
                <XAxis dataKey="title" tick={{ fontSize: 11, fontWeight: 700 }} tickFormatter={(v) => v.length > 14 ? v.slice(0, 14) + '…' : v} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="copyCount" fill="var(--purple)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Creator growth chart */}
        {isCreator && stats?.growth?.length > 0 && (
          <div className="hard-card rounded-[2rem] p-6">
            <h2 className="font-display text-lg font-black mb-5">Prompt Growth</h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.growth}>
                <XAxis dataKey="_id" tick={{ fontSize: 11, fontWeight: 700 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="var(--lime)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Quick links for user role */}
        {!isCreator && !isAdmin && (
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Add a Prompt', href: '/dashboard/add-prompt', desc: subscription === 'free' ? 'Free users: max 3 prompts' : 'Unlimited with Premium', color: 'var(--lime)' },
              { label: 'My Saved Prompts', href: '/dashboard/saved-prompts', desc: 'View all your bookmarks', color: 'var(--purple)' },
            ].map(({ label, href, desc, color }) => (
              <Link key={href} href={href} className="hard-card flex items-center justify-between rounded-[1.5rem] p-5 hover:opacity-90 transition-opacity">
                <div>
                  <p className="font-display font-black">{label}</p>
                  <p className="text-xs muted mt-1">{desc}</p>
                </div>
                <ArrowRight size={20} className="muted" />
              </Link>
            ))}
          </div>
        )}

        {/* Premium upgrade banner */}
        {subscription === 'free' && (
          <div className="hard-card rounded-[2rem] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Crown size={28} className="text-[var(--purple)]" />
              <div>
                <p className="font-display font-black">Upgrade to Premium</p>
                <p className="text-xs muted">Unlock all private prompts & unlimited submissions</p>
              </div>
            </div>
            <Link href="/pricing" className="btn-lime shrink-0 rounded-2xl px-6 py-2.5 font-black text-sm">Upgrade — $5</Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
