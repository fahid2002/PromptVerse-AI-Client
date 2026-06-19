'use client';
import { useEffect, useState } from 'react';
import { Flag } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const STATUS_COLORS = {
  pending: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-300',
  removed: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-300',
  warned: 'text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-300',
  dismissed: 'text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400',
};

export default function ReportedPromptsPage() {
  const { role } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = () => {
    axiosInstance.get('/reports').then((r) => setReports(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { if (role === 'admin') fetch(); }, [role]);

  const handleAction = async (id, action) => {
    try {
      await axiosInstance.patch(`/reports/${id}`, { action });
      toast.success(`Action: ${action}`);
      fetch();
    } catch { toast.error('Action failed'); }
  };

  if (role !== 'admin') return <DashboardLayout><p className="muted text-center py-20">Admin only.</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-black">Reported Prompts</h1>
        <span className="mini-badge">{reports.filter(r => r.status === 'pending').length} pending</span>
      </div>

      {loading ? <LoadingSpinner /> : reports.length === 0 ? (
        <div className="text-center py-20">
          <Flag size={40} className="mx-auto mb-4 opacity-20" />
          <p className="font-display text-lg font-black muted">No reports yet</p>
        </div>
      ) : (
        <div className="hard-card rounded-[2rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-ink">
                <tr>
                  {['Prompt', 'Reported By', 'Reason', 'Description', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="p-4 text-left font-black text-xs uppercase tracking-wide muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r._id} className="table-row">
                    <td className="p-4 font-bold max-w-[140px] truncate">{r.promptTitle}</td>
                    <td className="p-4 muted text-xs">{r.userEmail}</td>
                    <td className="p-4 text-xs font-bold">{r.reason}</td>
                    <td className="p-4 muted text-xs max-w-[160px] truncate">{r.description || '—'}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-black capitalize ${STATUS_COLORS[r.status] || ''}`}>{r.status}</span>
                    </td>
                    <td className="p-4">
                      {r.status === 'pending' && (
                        <div className="flex gap-1.5">
                          <button onClick={() => handleAction(r._id, 'removed')}
                            className="rounded-xl border-2 border-red-200 px-2.5 py-1 text-xs font-black text-red-500 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950/30 transition-colors">
                            Remove
                          </button>
                          <button onClick={() => handleAction(r._id, 'warned')}
                            className="rounded-xl border-2 border-orange-200 px-2.5 py-1 text-xs font-black text-orange-500 hover:bg-orange-50 dark:border-orange-800 dark:hover:bg-orange-950/30 transition-colors">
                            Warn
                          </button>
                          <button onClick={() => handleAction(r._id, 'dismissed')}
                            className="rounded-xl border-2 border-gray-200 px-2.5 py-1 text-xs font-black muted hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800 transition-colors">
                            Dismiss
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
