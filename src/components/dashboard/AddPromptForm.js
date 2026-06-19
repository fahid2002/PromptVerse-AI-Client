'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Upload, X } from 'lucide-react';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import { useRouter } from 'next/navigation';
import { aiTools, categories, difficultyLevels } from '@/data/siteConfig';

export default function AddPromptForm({ initial, promptId, onSuccess }) {
  const { user } = useAuth();
  const router = useRouter();
  const isEdit = !!promptId;

  const [form, setForm] = useState({
    title: initial?.title || '',
    description: initial?.description || '',
    content: initial?.content || '',
    category: initial?.category || '',
    aiTool: initial?.aiTool || '',
    tags: initial?.tags?.join(', ') || '',
    difficulty: initial?.difficulty || 'Beginner',
    visibility: initial?.visibility || 'public',
    thumbnail: initial?.thumbnail || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const uploadImage = async () => {
    if (!imageFile) return form.thumbnail;
    setUploading(true);
    try {
      const data = new FormData();
      data.append('image', imageFile);
      const res = await axiosInstance.post('/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data.url;
    } catch {
      throw new Error('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content || !form.category || !form.aiTool) {
      return toast.error('Please fill all required fields');
    }
    setSubmitting(true);
    try {
      const thumbnailUrl = await uploadImage();
      const payload = {
        ...form,
        thumbnail: thumbnailUrl,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        creatorEmail: user.email,
      };
      if (isEdit) {
        await axiosInstance.patch(`/prompts/${promptId}`, payload);
        toast.success('Prompt updated and re-submitted for review');
      } else {
        await axiosInstance.post('/prompts', payload);
        toast.success('Prompt submitted! Pending admin review.');
      }
      onSuccess?.();
      router.push('/dashboard/my-prompts');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <label className="mb-1.5 block text-sm font-black">Prompt Title *</label>
        <input name="title" value={form.title} onChange={handleChange} required
          placeholder="e.g. Expert Blog Post Writer" className="input-box w-full rounded-2xl px-4 py-3 text-sm" />
      </div>

      {/* Description */}
      <div>
        <label className="mb-1.5 block text-sm font-black">Description *</label>
        <textarea name="description" value={form.description} onChange={handleChange} required
          rows={3} placeholder="Short description of what this prompt does…" className="input-box w-full rounded-2xl p-4 text-sm" />
      </div>

      {/* Content */}
      <div>
        <label className="mb-1.5 block text-sm font-black">Prompt Content *</label>
        <textarea name="content" value={form.content} onChange={handleChange} required
          rows={6} placeholder="The actual prompt text users will copy…" className="input-box w-full rounded-2xl p-4 text-sm font-mono" />
      </div>

      {/* Row: Category + AI Tool */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-black">Category *</label>
          <select name="category" value={form.category} onChange={handleChange} required
            className="input-box w-full rounded-2xl px-4 py-3 text-sm">
            <option value="">Select category</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-black">AI Tool *</label>
          <select name="aiTool" value={form.aiTool} onChange={handleChange} required
            className="input-box w-full rounded-2xl px-4 py-3 text-sm">
            <option value="">Select AI tool</option>
            {aiTools.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="mb-1.5 block text-sm font-black">Tags (comma-separated)</label>
        <input name="tags" value={form.tags} onChange={handleChange}
          placeholder="writing, seo, content" className="input-box w-full rounded-2xl px-4 py-3 text-sm" />
      </div>

      {/* Row: Difficulty + Visibility */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-black">Difficulty</label>
          <select name="difficulty" value={form.difficulty} onChange={handleChange}
            className="input-box w-full rounded-2xl px-4 py-3 text-sm">
            {difficultyLevels.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-black">Visibility</label>
          <select name="visibility" value={form.visibility} onChange={handleChange}
            className="input-box w-full rounded-2xl px-4 py-3 text-sm">
            <option value="public">Public (free)</option>
            <option value="private">Private (premium only)</option>
          </select>
        </div>
      </div>

      {/* Thumbnail upload */}
      <div>
        <label className="mb-1.5 block text-sm font-black">Thumbnail Image</label>
        <div className="flex items-center gap-4">
          <label className="btn-outline flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-sm font-black">
            <Upload size={16} /> {imageFile ? imageFile.name : 'Choose image'}
            <input type="file" accept="image/*" className="hidden" onChange={(e) => setImageFile(e.target.files[0])} />
          </label>
          {imageFile && (
            <button type="button" onClick={() => setImageFile(null)} className="muted hover:text-red-500">
              <X size={18} />
            </button>
          )}
          {form.thumbnail && !imageFile && <span className="text-xs muted">Current: saved</span>}
        </div>
      </div>

      <button type="submit" disabled={submitting || uploading}
        className="btn-lime w-full rounded-2xl py-3.5 font-black disabled:opacity-60">
        {uploading ? 'Uploading image…' : submitting ? 'Submitting…' : isEdit ? 'Update Prompt' : 'Submit Prompt'}
      </button>
      <p className="text-center text-xs muted">All prompts start as <strong>pending</strong> and require admin approval before going live.</p>
    </form>
  );
}
