'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Crown, FileText, Mail, User, ShieldCheck } from 'lucide-react';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function ProfilePage() {
  const { user, role, subscription } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;
    axiosInstance.get(`/users/${user.email}`).then((r) => setProfile(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [user]);

  if (loading) return <DashboardLayout><LoadingSpinner /></DashboardLayout>;

  return (
    <DashboardLayout>
      <h1 className="font-display text-3xl font-black mb-8">My Profile</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="hard-card rounded-[2rem] p-8 flex flex-col items-center text-center gap-4">
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-ink bg-gradient-to-br from-[var(--purple)] to-[var(--cyan)]">
            {user?.image ? (
              <Image src={user.image} alt={user.name} fill className="object-cover" />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center font-display text-3xl font-black text-white">
                {user?.name?.[0]?.toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <h2 className="font-display text-xl font-black">{user?.name}</h2>
            <p className="muted text-sm">{user?.email}</p>
          </div>
          <span className="mini-badge capitalize">{role}</span>
          <span className={`mini-badge capitalize ${subscription === 'premium' ? 'bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-300' : ''}`}>
            {subscription === 'premium' ? '👑 Premium' : 'Free Plan'}
          </span>
        </div>

        <div className="hard-card rounded-[2rem] p-7 space-y-5 lg:col-span-2">
          <h2 className="font-display text-xl font-black">Account Details</h2>
          {[
            { Icon: User, label: 'Full Name', value: user?.name },
            { Icon: Mail, label: 'Email', value: user?.email },
            { Icon: ShieldCheck, label: 'Role', value: role },
            { Icon: Crown, label: 'Subscription', value: subscription },
            { Icon: FileText, label: 'Total Prompts', value: profile?.totalPrompts ?? 0 },
          ].map(({ Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 border-b border-ink pb-4 last:border-0 last:pb-0">
              <Icon size={18} className="muted shrink-0" />
              <div>
                <p className="text-xs muted font-bold uppercase tracking-wide">{label}</p>
                <p className="font-black capitalize">{value}</p>
              </div>
            </div>
          ))}
          {subscription === 'free' && (
            <Link href="/pricing" className="btn-lime flex items-center justify-center gap-2 rounded-2xl py-3 font-black text-sm mt-2">
              <Crown size={16} /> Upgrade to Premium — $5
            </Link>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
