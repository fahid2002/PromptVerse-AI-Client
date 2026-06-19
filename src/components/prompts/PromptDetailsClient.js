'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  Copy, Bookmark, BookmarkCheck, Flag, Star, Lock,
  Tag, Wrench, BarChart2, User, Calendar, Crown, Check
} from 'lucide-react';
import { motion } from 'framer-motion';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import StarRating from '@/components/shared/StarRating';
import Modal from '@/components/shared/Modal';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { reportReasons } from '@/data/siteConfig';

export default function PromptDetailsClient() {
  const { id } = useParams();
  const router = useRouter();
  const { user, isAuthenticated, subscription } = useAuth();

  const [prompt, setPrompt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 0, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [report, setReport] = useState({ reason: '', description: '' });
  const [submittingReport, setSubmittingReport] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) { router.push(`/login?callbackUrl=/prompt/${id}`); return; }
    axiosInstance.get(`/prompts/${id}`).then((r) => {
      setPrompt(r.data);
    }).catch(() => toast.error('Failed to load prompt')).finally(() => setLoading(false));
  }, [id, isAuthenticated]);

  useEffect(() => {
    if (!user?.email || !id) return;
    axiosInstance.get(`/bookmarks/check/${user.email}/${id}`).then((r) => setBookmarked(r.data.bookmarked)).catch(() => {});
  }, [user, id]);

  const handleBookmark = async () => {
    try {
      const res = await axiosInstance.post('/bookmarks', { userEmail: user.email, promptId: id });
      setBookmarked(res.data.bookmarked);
      toast.success(res.data.message);
    } catch { toast.error('Failed to bookmark'); }
  };

  const handleCopy = async () => {
    if (prompt.locked) return;
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      await axiosInstance.patch(`/prompts/copy/${id}`);
      setPrompt((p) => ({ ...p, copyCount: p.copyCount + 1 }));
      toast.success('Prompt copied to clipboard!');
    } catch { toast.error('Copy failed'); }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!reviewForm.rating) return toast.error('Please select a rating');
    setSubmittingReview(true);
    try {
      await axiosInstance.post('/reviews', { promptId: id, userEmail: user.email, ...reviewForm });
      toast.success('Review submitted!');
      setReviewForm({ rating: 0, comment: '' });
      const r = await axiosInstance.get(`/prompts/${id}`);
      setPrompt(r.data);
    } catch (e) { toast.error(e.response?.data?.message || 'Failed to submit review'); }
    finally { setSubmittingReview(false); }
  };

  const handleReport = async () => {
    if (!report.reason) return toast.error('Select a reason');
    setSubmittingReport(true);
    try {
      await axiosInstance.post('/reports', { promptId: id, userEmail: user.email, ...report });
      toast.success('Report submitted to admin');
      setReportOpen(false);
      setReport({ reason: '', description: '' });
    } catch { toast.error('Failed to submit report'); }
    finally { setSubmittingReport(false); }
  };

  if (loading) return <LoadingSpinner />;
  if (!prompt) return <div className="min-h-[50vh] flex items-center justify-center"><p className="font-display text-xl font-black muted">Prompt not found</p></div>;

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8 lg:grid-cols-3">

        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="hard-card rounded-[2rem] p-7">
            {prompt.thumbnail && (
              <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl">
                <Image src={prompt.thumbnail} alt={prompt.title} fill className="object-cover" />
              </div>
            )}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge"><Tag size={12} /> {prompt.category}</span>
              <span className="badge"><Wrench size={12} /> {prompt.aiTool}</span>
              <span className="mini-badge">{prompt.difficulty}</span>
              {prompt.visibility === 'private' && <span className="mini-badge flex gap-1 items-center"><Crown size={11} /> Premium</span>}
            </div>
            <h1 className="font-display text-3xl font-black leading-tight">{prompt.title}</h1>
            <p className="mt-3 muted leading-relaxed">{prompt.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {prompt.tags?.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-[var(--purple)]/10 px-3 py-1 text-xs font-bold text-[var(--purple)]">#{tag}</span>
              ))}
            </div>
          </div>

          {/* Prompt content */}
          <div className="hard-card rounded-[2rem] p-7">
            <h2 className="font-display text-lg font-black mb-4">Prompt Content</h2>
            {prompt.locked ? (
              <div className="relative rounded-2xl overflow-hidden">
                <div className="blur-sm select-none pointer-events-none rounded-2xl bg-[var(--purple)]/5 p-5 font-mono text-sm leading-relaxed min-h-[120px]">
                  This premium prompt content is locked. Subscribe to Premium to unlock access to this and all other private prompts in the marketplace.
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/40 rounded-2xl">
                  <Lock size={36} className="text-white" />
                  <p className="font-display font-black text-white text-lg">Premium Content Locked</p>
                  <Link href="/pricing" className="btn-lime rounded-2xl px-6 py-2.5 font-black text-sm">
                    Subscribe to Premium — $5
                  </Link>
                </div>
              </div>
            ) : (
              <div className="relative rounded-2xl bg-[var(--purple)]/5 p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                {prompt.content}
                <button
                  onClick={handleCopy}
                  className="absolute right-3 top-3 btn-lime flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black"
                >
                  {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy</>}
                </button>
              </div>
            )}
          </div>

          {/* Usage Instructions */}
          {prompt.usageInstructions && (
            <div className="hard-card rounded-[2rem] p-7">
              <h2 className="font-display text-lg font-black mb-3">Usage Instructions</h2>
              <p className="muted text-sm leading-relaxed">{prompt.usageInstructions}</p>
            </div>
          )}

          {/* Reviews */}
          <div className="hard-card rounded-[2rem] p-7">
            <h2 className="font-display text-xl font-black mb-6">
              Reviews ({prompt.reviews?.length || 0}) · ⭐ {prompt.avgRating}
            </h2>

            {/* Add review */}
            {isAuthenticated && !prompt.locked && (
              <form onSubmit={handleReview} className="mb-8 space-y-4 border-b border-ink pb-8">
                <div>
                  <label className="mb-2 block text-sm font-black">Your Rating</label>
                  <StarRating value={reviewForm.rating} onChange={(v) => setReviewForm((f) => ({ ...f, rating: v }))} />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-black">Comment</label>
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                    required
                    rows={3}
                    placeholder="Share your experience…"
                    className="input-box w-full rounded-2xl p-4 text-sm"
                  />
                </div>
                <button type="submit" disabled={submittingReview} className="btn-lime rounded-2xl px-6 py-2.5 font-black text-sm disabled:opacity-60">
                  {submittingReview ? 'Submitting…' : 'Submit Review'}
                </button>
              </form>
            )}

            {prompt.reviews?.length === 0 ? (
              <p className="muted text-sm">No reviews yet. Be the first!</p>
            ) : (
              <div className="space-y-5">
                {prompt.reviews.map((r) => (
                  <div key={r._id} className="border-b border-ink pb-5">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-black text-sm">{r.userName}</p>
                        <p className="text-xs muted">{r.userEmail} · {new Date(r.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={13} className={i < r.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm muted">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="hard-card rounded-[2rem] p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-black">
              <BarChart2 size={16} className="text-[var(--purple)]" />
              <span>{prompt.copyCount} copies</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-black">
              <Star size={16} className="text-yellow-400" />
              <span>{prompt.avgRating} avg rating</span>
            </div>

            <button onClick={handleBookmark} className="btn-outline w-full flex items-center justify-center gap-2 rounded-2xl py-3 font-black text-sm">
              {bookmarked ? <><BookmarkCheck size={16} className="text-[var(--lime)]" /> Bookmarked</> : <><Bookmark size={16} /> Bookmark</>}
            </button>

            {!prompt.locked && (
              <button onClick={handleCopy} className="btn-lime w-full flex items-center justify-center gap-2 rounded-2xl py-3 font-black text-sm">
                {copied ? <><Check size={16} /> Copied!</> : <><Copy size={16} /> Copy Prompt</>}
              </button>
            )}

            <button onClick={() => setReportOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-red-200 py-3 text-sm font-black text-red-500 hover:bg-red-50 transition-colors dark:border-red-900 dark:hover:bg-red-950/30">
              <Flag size={16} /> Report
            </button>
          </div>

          {/* Creator info */}
          <div className="hard-card rounded-[2rem] p-6">
            <h3 className="font-display font-black mb-4">Creator</h3>
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-ink bg-gradient-to-br from-[var(--purple)] to-[var(--cyan)]">
                {prompt.creatorPhoto ? (
                  <Image src={prompt.creatorPhoto} alt={prompt.creatorName} fill className="object-cover" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center font-display font-black text-white">
                    {prompt.creatorName?.[0]?.toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <p className="font-black text-sm">{prompt.creatorName}</p>
                <p className="text-xs muted">{prompt.creatorEmail}</p>
              </div>
            </div>
          </div>

          <div className="hard-card rounded-[2rem] p-6 text-sm space-y-3">
            <div className="flex justify-between"><span className="muted">Visibility</span><span className="font-black capitalize">{prompt.visibility}</span></div>
            <div className="flex justify-between"><span className="muted">Difficulty</span><span className="font-black">{prompt.difficulty}</span></div>
            <div className="flex justify-between"><span className="muted">AI Tool</span><span className="font-black">{prompt.aiTool}</span></div>
            <div className="flex justify-between"><span className="muted">Published</span><span className="font-black">{new Date(prompt.createdAt).toLocaleDateString()}</span></div>
          </div>
        </div>
      </motion.div>

      {/* Report Modal */}
      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="Report Prompt">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-black">Reason</label>
            <select value={report.reason} onChange={(e) => setReport((r) => ({ ...r, reason: e.target.value }))}
              className="input-box w-full rounded-2xl px-4 py-3 text-sm">
              <option value="">Select a reason</option>
              {reportReasons.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-black">Additional details (optional)</label>
            <textarea value={report.description} onChange={(e) => setReport((r) => ({ ...r, description: e.target.value }))}
              rows={3} className="input-box w-full rounded-2xl p-4 text-sm" placeholder="Describe the issue…" />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setReportOpen(false)} className="btn-outline flex-1 rounded-2xl py-3 font-black text-sm">Cancel</button>
            <button onClick={handleReport} disabled={submittingReport}
              className="flex-1 rounded-2xl bg-red-500 py-3 font-black text-sm text-white hover:bg-red-600 disabled:opacity-60 transition-colors">
              {submittingReport ? 'Submitting…' : 'Submit Report'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
