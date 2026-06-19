'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Copy, FileText, Trophy } from 'lucide-react';
import axiosInstance from '@/libs/api';

export default function TopCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance.get('/users/top-creators').then((res) => {
      setCreators(res.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (!loading && creators.length === 0) return null;

  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="section-label mb-3 block">Community Leaders</span>
          <h2 className="font-display text-4xl font-black md:text-5xl">
            Top <span className="gradient-text">Creators</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md muted">
            The prompt engineers powering our community — ranked by total prompt copies.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="hard-card rounded-[2rem] p-6 text-center">
                  <div className="skeleton mx-auto mb-4 h-20 w-20 rounded-full" />
                  <div className="skeleton mx-auto h-5 w-2/3 rounded-lg" />
                  <div className="skeleton mx-auto mt-3 h-4 w-1/2 rounded-lg" />
                </div>
              ))
            : creators.map(({ _id, name, photo, totalPrompts, totalCopies }, i) => (
                <motion.div
                  key={_id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="hard-card flex flex-col items-center rounded-[2rem] p-7 text-center"
                >
                  {i === 0 && (
                    <div className="mb-2">
                      <Trophy size={22} className="text-yellow-400" />
                    </div>
                  )}
                  <div className="relative mb-4 h-20 w-20 overflow-hidden rounded-full border-4 border-ink bg-gradient-to-br from-[var(--purple)] to-[var(--cyan)]">
                    {photo ? (
                      <Image src={photo} alt={name} fill className="object-cover" />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center font-display text-2xl font-black text-white">
                        {name?.[0]?.toUpperCase()}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base font-black">{name}</h3>
                  <div className="mt-3 flex gap-4 text-xs muted">
                    <span className="flex items-center gap-1"><FileText size={12} /> {totalPrompts}</span>
                    <span className="flex items-center gap-1"><Copy size={12} /> {totalCopies}</span>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
