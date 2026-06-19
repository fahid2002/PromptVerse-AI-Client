'use client';
import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import axiosInstance from '@/libs/api';
import PromptCard from '@/components/shared/PromptCard';
import CardSkeleton from '@/components/shared/CardSkeleton';
import { difficultyLevels } from '@/data/siteConfig';

export default function AllPromptsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [prompts, setPrompts] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    aiTool: '',
    difficulty: '',
    sort: 'latest',
    page: 1,
  });
  const [filterOptions, setFilterOptions] = useState({ categories: [], aiTools: [] });

  useEffect(() => {
    axiosInstance.get('/prompts/filters').then((r) => setFilterOptions(r.data)).catch(() => {});
  }, []);

  const fetchPrompts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v); });
      const res = await axiosInstance.get(`/prompts?${params.toString()}`);
      setPrompts(res.data.prompts);
      setTotal(res.data.total);
      setTotalPages(res.data.totalPages);
    } catch {
      setPrompts([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchPrompts(); }, [fetchPrompts]);

  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value, page: 1 }));

  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-10">
        <span className="section-label mb-2 block">Marketplace</span>
        <h1 className="font-display text-4xl font-black md:text-5xl">
          All <span className="gradient-text">Prompts</span>
        </h1>
        {!loading && <p className="mt-2 muted text-sm">{total} prompts found</p>}
      </div>

      {/* Search + Filters */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 muted" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            placeholder="Search title, tags, AI tool…"
            className="input-box w-full rounded-2xl py-3 pl-11 pr-4 text-sm"
          />
        </div>

        {[
          { key: 'category', label: 'Category', options: filterOptions.categories },
          { key: 'aiTool', label: 'AI Tool', options: filterOptions.aiTools },
          { key: 'difficulty', label: 'Difficulty', options: difficultyLevels },
        ].map(({ key, label, options }) => (
          <select
            key={key}
            value={filters[key]}
            onChange={(e) => update(key, e.target.value)}
            className="input-box rounded-2xl px-4 py-3 text-sm font-semibold"
          >
            <option value="">{label}</option>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        ))}

        <select
          value={filters.sort}
          onChange={(e) => update('sort', e.target.value)}
          className="input-box rounded-2xl px-4 py-3 text-sm font-semibold"
        >
          <option value="latest">Latest</option>
          <option value="popular">Most Popular</option>
          <option value="copied">Most Copied</option>
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <CardSkeleton count={9} />
      ) : prompts.length === 0 ? (
        <div className="flex min-h-[30vh] flex-col items-center justify-center gap-3">
          <SlidersHorizontal size={40} className="opacity-20" />
          <p className="font-display text-lg font-black muted">No prompts found</p>
          <button onClick={() => setFilters({ search: '', category: '', aiTool: '', difficulty: '', sort: 'latest', page: 1 })}
            className="btn-lime mt-2 rounded-2xl px-5 py-2.5 text-sm font-black">Clear Filters</button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {prompts.map((p, i) => <PromptCard key={p._id} prompt={p} index={i} />)}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            disabled={filters.page <= 1}
            onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))}
            className="btn-outline grid h-10 w-10 place-items-center rounded-full disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
            <button
              key={pg}
              onClick={() => setFilters((f) => ({ ...f, page: pg }))}
              className={`h-10 w-10 rounded-full font-black text-sm transition-all ${pg === filters.page ? 'btn-lime' : 'btn-outline'}`}
            >
              {pg}
            </button>
          ))}
          <button
            disabled={filters.page >= totalPages}
            onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))}
            className="btn-outline grid h-10 w-10 place-items-center rounded-full disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
