'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import axiosInstance from '@/libs/api';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch latest 6 reviews across all prompts (public endpoint)
    axiosInstance.get('/reviews/prompt/latest').then((res) => {
      setReviews(res.data.slice(0, 6));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (!loading && reviews.length === 0) return null;

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="section-label mb-3 block">What Users Say</span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl font-black md:text-5xl"
          >
            Community <span className="gradient-text">Reviews</span>
          </motion.h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="soft-card rounded-[2rem] p-6">
                  <div className="skeleton h-5 w-32 rounded-lg" />
                  <div className="skeleton mt-4 h-16 w-full rounded-lg" />
                  <div className="skeleton mt-4 h-4 w-24 rounded-lg" />
                </div>
              ))
            : reviews.map((review, i) => (
                <motion.div
                  key={review._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="soft-card relative rounded-[2rem] p-6"
                >
                  <Quote size={28} className="mb-3 opacity-20" />
                  <div className="mb-3 flex gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        size={14}
                        className={s < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <p className="text-sm muted leading-relaxed line-clamp-4">{review.comment}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-gradient-to-br from-[var(--purple)] to-[var(--cyan)] font-display text-sm font-black text-white">
                      {review.userName?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-black">{review.userName}</p>
                      <p className="text-xs muted">{new Date(review.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
