'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BookmarkX, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function SavedPromptsPage() {
  const { user } = useAuth();
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    if (!user?.email) return;
    setLoading(true);
    try {
      const r = await axiosInstance.get(`/bookmarks/${user.email}`);
      setPrompts(r.data);
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { fetch(); }, [user]);

  const removeBookmark = async (promptId) => {
    try {
      await axiosInstance.post('/bookmarks', { userEmail: user.email, promptId });
      toast.success('Bookmark removed');
      fetch();
    } catch { toast.error('Failed to remove bookmark'); }
  };

  return (
    <DashboardLayout>
      <h1 className="font-display text-3xl font-black mb-8">Saved Prompts</h1>
      {loading ? <LoadingSpinner /> : prompts.length === 0 ? (
        <div className="text-center py-20 muted">
          <p className="font-display text-lg font-black">No saved prompts yet</p>
          <Link href="/all-prompts" className="btn-lime mt-4 inline-block rounded-2xl px-6 py-2.5 font-black text-sm">Browse Prompts</Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {prompts.map((p) => (
            <div key={p._id} className="hard-card rounded-[2rem] p-5 flex flex-col gap-3">
              <div>
                <h3 className="font-display font-black line-clamp-2">{p.title}</h3>
                <p className="text-xs muted mt-1">{p.category} · {p.aiTool}</p>
              </div>
              <div className="flex gap-2 mt-auto">
                <Link href={`/prompt/${p._id}`} className="btn-lime flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-black">
                  <Eye size={14} /> View
                </Link>
                <button onClick={() => removeBookmark(p._id)} className="btn-outline flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-black">
                  <BookmarkX size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
