'use client';
import { useEffect, useState } from 'react';
import { Users, FileText, Star, Copy } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const COLORS = ['#7c3aed', '#d9ff2f', '#ef5da8', '#06b6d4'];

function StatCard({ Icon, label, value, color }) {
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

export default function AdminAnalyticsPage() {
  const { role } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (role !== 'admin') return;
    axiosInstance.get('/analytics/admin').then((r) => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [role]);

  if (role !== 'admin') return <DashboardLayout><p className="muted text-center py-20">Admin only.</p></DashboardLayout>;

  const pieData = stats
    ? [
        { name: 'Users', value: stats.totalUsers },
        { name: 'Prompts', value: stats.totalPrompts },
        { name: 'Reviews', value: stats.totalReviews },
        { name: 'Copies', value: stats.totalCopies },
      ]
    : [];

  const barData = stats
    ? [
        { label: 'Users', value: stats.totalUsers },
        { label: 'Prompts', value: stats.totalPrompts },
        { label: 'Reviews', value: stats.totalReviews },
        { label: 'Copies', value: stats.totalCopies },
      ]
    : [];

  return (
    <DashboardLayout>
      <h1 className="font-display text-3xl font-black mb-8">Platform Analytics</h1>

      {loading ? <LoadingSpinner /> : (
        <div className="space-y-8">
          {/* Stat cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard Icon={Users} label="Total Users" value={stats?.totalUsers} color="var(--lime)" />
            <StatCard Icon={FileText} label="Total Prompts" value={stats?.totalPrompts} color="var(--purple)" />
            <StatCard Icon={Star} label="Total Reviews" value={stats?.totalReviews} color="var(--pink)" />
            <StatCard Icon={Copy} label="Total Copies" value={stats?.totalCopies} color="var(--cyan)" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Bar chart */}
            <div className="hard-card rounded-[2rem] p-6">
              <h2 className="font-display text-lg font-black mb-5">Platform Overview</h2>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={barData}>
                  <XAxis dataKey="label" tick={{ fontSize: 12, fontWeight: 700 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {barData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie chart */}
            <div className="hard-card rounded-[2rem] p-6">
              <h2 className="font-display text-lg font-black mb-5">Distribution</h2>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
