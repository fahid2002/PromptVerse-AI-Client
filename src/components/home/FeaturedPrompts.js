'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import axiosInstance from '@/libs/api';
import PromptCard from '@/components/shared/PromptCard';
import CardSkeleton from '@/components/shared/CardSkeleton';
import Link from 'next/link';

export default function FeaturedPrompts() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance.get('/prompts/featured').then((res) => {
      setPrompts(res.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="section-label mb-3">Featured Picks</span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl font-black md:text-5xl"
          >
            Trending <span className="gradient-text">Prompts</span>
          </motion.h2>
          <p className="mt-4 max-w-xl muted">
            Hand-picked high-quality prompts loved by the community. Copy, remix, and supercharge your AI workflow.
          </p>
        </div>

        {loading ? (
          <CardSkeleton count={6} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {prompts.map((prompt, i) => (
              <PromptCard key={prompt._id} prompt={prompt} index={i} />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link href="/all-prompts" className="btn-lime inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 font-black">
            <Sparkles size={18} /> View All Prompts
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
