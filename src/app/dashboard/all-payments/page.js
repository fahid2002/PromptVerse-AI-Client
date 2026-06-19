'use client';
import { useEffect, useState } from 'react';
import { CreditCard } from 'lucide-react';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function AllPaymentsPage() {
  const { role } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (role !== 'admin') return;
    axiosInstance.get('/payments').then((r) => setPayments(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [role]);

  const total = payments.reduce((sum, p) => sum + p.amount, 0);

  if (role !== 'admin') return <DashboardLayout><p className="muted text-center py-20">Admin only.</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-black">All Payments</h1>
        <div className="flex items-center gap-3">
          <span className="mini-badge">{payments.length} transactions</span>
          <span className="mini-badge bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-300">
            ${total} total revenue
          </span>
        </div>
      </div>

      {loading ? <LoadingSpinner /> : payments.length === 0 ? (
        <div className="text-center py-20">
          <CreditCard size={40} className="mx-auto mb-4 opacity-20" />
          <p className="font-display text-lg font-black muted">No payments yet</p>
        </div>
      ) : (
        <div className="hard-card rounded-[2rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-ink">
                <tr>
                  {['Transaction ID', 'Email', 'Amount', 'Status', 'Date'].map((h) => (
                    <th key={h} className="p-4 text-left font-black text-xs uppercase tracking-wide muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p._id} className="table-row">
                    <td className="p-4 font-mono text-xs muted max-w-[180px] truncate">{p.transactionId}</td>
                    <td className="p-4 font-bold">{p.email}</td>
                    <td className="p-4 font-black text-green-600">${p.amount}</td>
                    <td className="p-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-black capitalize ${p.status === 'paid' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' : 'bg-red-100 text-red-600'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 muted text-xs">{new Date(p.createdAt).toLocaleDateString()}</td>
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
