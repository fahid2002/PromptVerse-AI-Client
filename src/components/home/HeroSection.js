'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Sparkles, Zap, Brain, Palette, Code2, ArrowRight } from 'lucide-react';
import axiosInstance from '@/libs/api';

const FLOATING_ITEMS = [
  { Icon: Brain, label: 'AI Writing', color: 'var(--purple)', rot: '-8deg' },
  { Icon: Code2, label: 'Dev Prompts', color: 'var(--cyan)', rot: '5deg' },
  { Icon: Palette, label: 'Image Gen', color: 'var(--pink)', rot: '-4deg' },
  { Icon: Zap, label: 'Productivity', color: 'var(--lime)', rot: '9deg' },
];

export default function HeroSection() {
  const [query, setQuery] = useState('');
  const [trendingTags, setTrendingTags] = useState([]);
  const router = useRouter();

  useEffect(() => {
    axiosInstance.get('/prompts/filters').then((res) => {
      const allTags = res.data.categories || [];
      const shuffled = [...allTags].sort(() => Math.random() - 0.5).slice(0, 5);
      setTrendingTags(shuffled);
    }).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) router.push(`/all-prompts?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-24">
      {/* Background blobs */}
      <div className="hero-blob absolute -top-16 right-0 opacity-60 md:right-16" />
      <div
        className="hero-blob absolute bottom-0 left-0 opacity-40"
        style={{ width: 200, height: 160, animationDelay: '3s' }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left — Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5"
          >
            <span className="badge">
              <Sparkles size={12} /> The AI Prompt Marketplace
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-black leading-[1.07] tracking-tight md:text-6xl"
          >
            Discover &amp; Share{' '}
            <span className="gradient-text">AI Prompts</span>{' '}
            That Actually Work
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-md text-base muted leading-relaxed"
          >
            A community-driven marketplace for ChatGPT, Gemini, Claude, Midjourney and more.
            Publish, bookmark and manage prompts that supercharge your workflow.
          </motion.p>

          {/* Search bar */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex max-w-lg gap-0 rounded-2xl border-2 border-ink bg-white shadow-hard overflow-hidden dark:bg-[rgba(15,23,42,0.9)]"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prompts, tags, AI tools…"
              className="input-box flex-1 border-0 bg-transparent px-5 py-3.5 text-sm font-semibold focus:ring-0"
            />
            <button
              type="submit"
              className="btn-lime m-1 flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-black"
            >
              <Search size={16} /> Search
            </button>
          </motion.form>

          {/* Trending tags */}
          {trendingTags.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-5 flex flex-wrap gap-2"
            >
              <span className="text-xs muted font-bold mr-1 self-center">Trending:</span>
              {trendingTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => router.push(`/all-prompts?category=${tag}`)}
                  className="mini-badge cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {tag}
                </button>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="/all-prompts"
              className="btn-lime flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-black"
            >
              Explore Prompts <ArrowRight size={16} />
            </a>
            <a
              href="/register"
              className="btn-outline flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-black"
            >
              Start Creating
            </a>
          </motion.div>
        </div>

        {/* Right — Floating cards */}
        <div className="relative hidden h-[420px] lg:block">
          <div className="dotted-orbit absolute inset-8 opacity-50" />
          <div className="dotted-orbit absolute inset-20 opacity-30" />

          {FLOATING_ITEMS.map(({ Icon, label, color, rot }, i) => {
            const positions = [
              { top: '8%', left: '50%' },
              { top: '38%', right: '4%' },
              { bottom: '12%', left: '48%' },
              { top: '42%', left: '2%' },
            ];
            const pos = positions[i];
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
                className="float-card hard-card absolute flex items-center gap-3 rounded-2xl px-4 py-3 font-display text-sm font-black"
                style={{ '--rot': rot, ...pos }}
              >
                <span
                  className="grid h-9 w-9 place-items-center rounded-xl border-2 border-ink"
                  style={{ background: color, color: '#0c1020' }}
                >
                  <Icon size={18} />
                </span>
                {label}
              </motion.div>
            );
          })}

          {/* Center sparkle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="grid h-20 w-20 place-items-center rounded-full border-2 border-ink bg-[var(--lime)]"
            >
              <Sparkles size={36} color="#0c1020" strokeWidth={2.5} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
