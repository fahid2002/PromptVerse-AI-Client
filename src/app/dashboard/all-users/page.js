'use client';
import { useEffect, useState } from 'react';
import { Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Modal from '@/components/shared/Modal';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function AllUsersPage() {
  const { role } = useAuth();
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deleteEmail, setDeleteEmail] = useState(null);

  const fetch = async (pg = 1) => {
    setLoading(true);
    try {
      const r = await axiosInstance.get(`/users?page=${pg}&limit=10`);
      setUsers(r.data.users);
      setTotal(r.data.total);
      setTotalPages(r.data.totalPages);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { if (role === 'admin') fetch(page); }, [role, page]);

  const changeRole = async (email, newRole) => {
    try {
      await axiosInstance.patch(`/users/role/${email}`, { role: newRole });
      toast.success('Role updated');
      fetch(page);
    } catch { toast.error('Failed to change role'); }
  };

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/users/${deleteEmail}`);
      toast.success('User deleted');
      setDeleteEmail(null);
      fetch(page);
    } catch { toast.error('Failed to delete user'); }
  };

  if (role !== 'admin') return <DashboardLayout><p className="muted text-center py-20">Admin only.</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-black">All Users</h1>
        <span className="mini-badge">{total} total</span>
      </div>
      {loading ? <LoadingSpinner /> : (
        <>
          <div className="hard-card rounded-[2rem] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-ink">
                  <tr>
                    {['Name', 'Email', 'Role', 'Subscription', 'Joined', 'Actions'].map((h) => (
                      <th key={h} className="p-4 text-left font-black text-xs uppercase tracking-wide muted">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} className="table-row">
                      <td className="p-4 font-bold">{u.name}</td>
                      <td className="p-4 muted text-xs">{u.email}</td>
                      <td className="p-4">
                        <select
                          value={u.role}
                          onChange={(e) => changeRole(u.email, e.target.value)}
                          className="input-box rounded-xl px-2 py-1 text-xs font-black"
                        >
                          {['user', 'creator', 'admin'].map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </td>
                      <td className="p-4">
                        <span className={`mini-badge capitalize ${u.subscription === 'premium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' : ''}`}>{u.subscription}</span>
                      </td>
                      <td className="p-4 muted text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td className="p-4">
                        <button onClick={() => setDeleteEmail(u.email)} className="grid h-8 w-8 place-items-center rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950/30 transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="btn-outline grid h-9 w-9 place-items-center rounded-full disabled:opacity-40"><ChevronLeft size={16} /></button>
              <span className="font-black text-sm">{page} / {totalPages}</span>
              <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="btn-outline grid h-9 w-9 place-items-center rounded-full disabled:opacity-40"><ChevronRight size={16} /></button>
            </div>
          )}
        </>
      )}
      <Modal open={!!deleteEmail} onClose={() => setDeleteEmail(null)} title="Delete User">
        <p className="muted text-sm mb-6">Delete <strong>{deleteEmail}</strong>? This cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteEmail(null)} className="btn-outline flex-1 rounded-2xl py-3 font-black text-sm">Cancel</button>
          <button onClick={handleDelete} className="flex-1 rounded-2xl bg-red-500 py-3 font-black text-sm text-white hover:bg-red-600 transition-colors">Delete</button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
