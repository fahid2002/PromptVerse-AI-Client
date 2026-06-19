'use client';
import { useEffect, useState } from 'react';
import { Check, X, Trash2, Star, StarOff, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Modal from '@/components/shared/Modal';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const STATUS_COLORS = { approved: 'text-green-600 bg-green-100', pending: 'text-yellow-600 bg-yellow-100', rejected: 'text-red-600 bg-red-100' };

export default function AdminAllPromptsPage() {
  const { role } = useAuth();
  const [prompts, setPrompts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [rejectModal, setRejectModal] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const fetch = async (pg = 1) => {
    setLoading(true);
    try {
      const r = await axiosInstance.get(`/prompts/admin/all?page=${pg}&limit=10`);
      setPrompts(r.data.prompts);
      setTotal(r.data.total);
      setTotalPages(r.data.totalPages);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { if (role === 'admin') fetch(page); }, [role, page]);

  const approve = async (id) => {
    try {
      await axiosInstance.patch(`/prompts/admin/approve/${id}`);
      toast.success('Prompt approved');
      fetch(page);
    } catch { toast.error('Failed'); }
  };

  const reject = async () => {
    if (!feedback.trim()) return toast.error('Feedback required');
    try {
      await axiosInstance.patch(`/prompts/admin/reject/${rejectModal}`, { feedback });
      toast.success('Prompt rejected');
      setRejectModal(null);
      setFeedback('');
      fetch(page);
    } catch { toast.error('Failed'); }
  };

  const toggleFeature = async (id) => {
    try {
      const r = await axiosInstance.patch(`/prompts/admin/feature/${id}`);
      toast.success(r.data.message);
      fetch(page);
    } catch { toast.error('Failed'); }
  };

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/prompts/${deleteId}`);
      toast.success('Prompt deleted');
      setDeleteId(null);
      fetch(page);
    } catch { toast.error('Failed'); }
  };

  if (role !== 'admin') return <DashboardLayout><p className="muted text-center py-20">Admin only.</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-black">All Prompts</h1>
        <span className="mini-badge">{total} total</span>
      </div>
      {loading ? <LoadingSpinner /> : (
        <>
          <div className="hard-card rounded-[2rem] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-ink">
                  <tr>
                    {['Title', 'Creator', 'Category', 'Status', 'Featured', 'Actions'].map((h) => (
                      <th key={h} className="p-4 text-left font-black text-xs uppercase tracking-wide muted">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {prompts.map((p) => (
                    <tr key={p._id} className="table-row">
                      <td className="p-4 font-bold max-w-[160px] truncate">{p.title}</td>
                      <td className="p-4 muted text-xs">{p.creatorEmail}</td>
                      <td className="p-4 muted">{p.category}</td>
                      <td className="p-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-black capitalize ${STATUS_COLORS[p.status] || ''}`}>{p.status}</span>
                      </td>
                      <td className="p-4">
                        <button onClick={() => toggleFeature(p._id)} title={p.featured ? 'Unfeature' : 'Feature'}>
                          {p.featured ? <Star size={16} className="fill-yellow-400 text-yellow-400" /> : <StarOff size={16} className="muted" />}
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-1.5">
                          {p.status !== 'approved' && (
                            <button onClick={() => approve(p._id)} className="grid h-8 w-8 place-items-center rounded-xl border-2 border-green-300 text-green-600 hover:bg-green-50 dark:border-green-800 dark:hover:bg-green-950/30 transition-colors" title="Approve">
                              <Check size={14} />
                            </button>
                          )}
                          {p.status !== 'rejected' && (
                            <button onClick={() => setRejectModal(p._id)} className="grid h-8 w-8 place-items-center rounded-xl border-2 border-yellow-300 text-yellow-600 hover:bg-yellow-50 dark:border-yellow-800 dark:hover:bg-yellow-950/30 transition-colors" title="Reject">
                              <X size={14} />
                            </button>
                          )}
                          <button onClick={() => setDeleteId(p._id)} className="grid h-8 w-8 place-items-center rounded-xl border-2 border-red-200 text-red-500 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-950/30 transition-colors" title="Delete">
                            <Trash2 size={14} />
                          </button>
                        </div>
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

      <Modal open={!!rejectModal} onClose={() => { setRejectModal(null); setFeedback(''); }} title="Reject Prompt">
        <div className="space-y-4">
          <label className="block text-sm font-black">Rejection Feedback (required)</label>
          <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} rows={4}
            placeholder="Explain why this prompt is being rejected…" className="input-box w-full rounded-2xl p-4 text-sm" />
          <div className="flex gap-3">
            <button onClick={() => { setRejectModal(null); setFeedback(''); }} className="btn-outline flex-1 rounded-2xl py-3 font-black text-sm">Cancel</button>
            <button onClick={reject} className="flex-1 rounded-2xl bg-yellow-500 py-3 font-black text-sm text-white hover:bg-yellow-600 transition-colors">Reject</button>
          </div>
        </div>
      </Modal>

      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Prompt">
        <p className="muted text-sm mb-6">This cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteId(null)} className="btn-outline flex-1 rounded-2xl py-3 font-black text-sm">Cancel</button>
          <button onClick={handleDelete} className="flex-1 rounded-2xl bg-red-500 py-3 font-black text-sm text-white hover:bg-red-600 transition-colors">Delete</button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
