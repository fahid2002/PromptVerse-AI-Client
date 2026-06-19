'use client';
import { useEffect, useState } from 'react';
import { Pencil, Trash2, BarChart2, ChevronLeft, ChevronRight, X, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Modal from '@/components/shared/Modal';
import AddPromptForm from '@/components/dashboard/AddPromptForm';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const STATUS_COLORS = { approved: 'text-green-600 bg-green-100', pending: 'text-yellow-600 bg-yellow-100', rejected: 'text-red-600 bg-red-100' };

export default function MyPromptsPage() {
  const { user } = useAuth();
  const [prompts, setPrompts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [editPrompt, setEditPrompt] = useState(null);
  const [analyticsPrompt, setAnalyticsPrompt] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const fetch = async (pg = 1) => {
    if (!user?.email) return;
    setLoading(true);
    try {
      const r = await axiosInstance.get(`/prompts/mine/${user.email}?page=${pg}&limit=10`);
      setPrompts(r.data.prompts);
      setTotalPages(r.data.totalPages);
    } catch { toast.error('Failed to load prompts'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetch(page); }, [user, page]);

  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/prompts/${deleteId}`);
      toast.success('Prompt deleted');
      setDeleteId(null);
      fetch(page);
    } catch { toast.error('Failed to delete'); }
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="font-display text-3xl font-black mb-8">My Prompts</h1>

        {loading ? <LoadingSpinner /> : prompts.length === 0 ? (
          <div className="text-center py-20 muted">
            <p className="font-display text-lg font-black">No prompts yet</p>
          </div>
        ) : (
          <>
            <div className="hard-card rounded-[2rem] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-ink">
                    <tr>
                      {['Title', 'Category', 'AI Tool', 'Status', 'Copies', 'Actions'].map((h) => (
                        <th key={h} className="p-4 text-left font-black text-xs uppercase tracking-wide muted">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {prompts.map((p) => (
                      <tr key={p._id} className="table-row">
                        <td className="p-4 font-bold max-w-[180px] truncate">{p.title}</td>
                        <td className="p-4 muted">{p.category}</td>
                        <td className="p-4 muted">{p.aiTool}</td>
                        <td className="p-4">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-black capitalize ${STATUS_COLORS[p.status] || ''}`}>{p.status}</span>
                          {p.status === 'rejected' && p.rejectionFeedback && (
                            <p className="text-xs text-red-500 mt-1 max-w-[160px] truncate">{p.rejectionFeedback}</p>
                          )}
                        </td>
                        <td className="p-4 font-black">{p.copyCount}</td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button onClick={() => setEditPrompt(p)} className="btn-outline grid h-8 w-8 place-items-center rounded-xl" title="Edit">
                              <Pencil size={14} />
                            </button>
                            <button onClick={() => setAnalyticsPrompt(p)} className="btn-outline grid h-8 w-8 place-items-center rounded-xl" title="Analytics">
                              <BarChart2 size={14} />
                            </button>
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

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="btn-outline grid h-9 w-9 place-items-center rounded-full disabled:opacity-40"><ChevronLeft size={16} /></button>
                <span className="font-black text-sm">{page} / {totalPages}</span>
                <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="btn-outline grid h-9 w-9 place-items-center rounded-full disabled:opacity-40"><ChevronRight size={16} /></button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Edit Modal */}
      <Modal open={!!editPrompt} onClose={() => setEditPrompt(null)} title="Edit Prompt">
        {editPrompt && <AddPromptForm initial={editPrompt} promptId={editPrompt._id} onSuccess={() => { setEditPrompt(null); fetch(page); }} />}
      </Modal>

      {/* Analytics Modal */}
      <Modal open={!!analyticsPrompt} onClose={() => setAnalyticsPrompt(null)} title="Prompt Analytics">
        {analyticsPrompt && (
          <div className="space-y-4">
            <p className="font-black">{analyticsPrompt.title}</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="analytics-stat text-center"><p className="text-2xl font-black">{analyticsPrompt.copyCount}</p><p className="text-xs muted">Copies</p></div>
              <div className="analytics-stat text-center"><p className="text-2xl font-black capitalize">{analyticsPrompt.status}</p><p className="text-xs muted">Status</p></div>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Prompt">
        <p className="muted text-sm mb-6">This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteId(null)} className="btn-outline flex-1 rounded-2xl py-3 font-black text-sm">Cancel</button>
          <button onClick={handleDelete} className="flex-1 rounded-2xl bg-red-500 py-3 font-black text-sm text-white hover:bg-red-600 transition-colors">Delete</button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
