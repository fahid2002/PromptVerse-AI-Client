'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Copy, Bookmark, Tag, Wrench, User } from 'lucide-react';
import { motion } from 'framer-motion';
import useAuth from '@/libs/useAuth';
import { useRouter } from 'next/navigation';

export default function PromptCard({ prompt, index = 0 }) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleViewDetails = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
      router.push('/login');
    }
  };

  const accentColors = ['var(--lime)', 'var(--purple)', 'var(--pink)', 'var(--cyan)'];
  const accent = accentColors[index % accentColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="hard-card flex flex-col rounded-[2rem] overflow-hidden"
    >
      {/* Thumbnail */}
      <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-[var(--purple)]/20 to-[var(--cyan)]/20">
        {prompt.thumbnail ? (
          <Image src={prompt.thumbnail} alt={prompt.title} fill className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="grid h-16 w-16 place-items-center rounded-3xl border-2 border-ink font-display text-3xl font-black"
              style={{ background: accent, color: '#0c1020' }}
            >
              {prompt.title?.[0]?.toUpperCase() || 'P'}
            </div>
          </div>
        )}
        {prompt.visibility === 'private' && (
          <span className="absolute right-3 top-3 mini-badge">Premium</span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-base font-black leading-snug line-clamp-2">{prompt.title}</h3>

        <div className="flex flex-wrap gap-2">
          <span className="badge text-xs">
            <Tag size={11} /> {prompt.category}
          </span>
          <span className="badge text-xs">
            <Wrench size={11} /> {prompt.aiTool}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs muted mt-auto pt-2 border-t border-ink">
          <span className="flex items-center gap-1">
            <Copy size={12} /> {prompt.copyCount ?? 0}
          </span>
          <span className="flex items-center gap-1 ml-auto">
            <User size={12} /> {prompt.creatorName}
          </span>
        </div>

        <Link
          href={`/prompt/${prompt._id}`}
          onClick={handleViewDetails}
          className="btn-lime mt-2 block rounded-2xl py-2.5 text-center text-sm font-black"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
}
