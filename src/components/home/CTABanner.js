'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hard-card relative overflow-hidden rounded-[2.5rem] p-12 text-center"
        >
          {/* Background accent */}
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[var(--lime)] opacity-30 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-[var(--purple)] opacity-20 blur-3xl" />

          <div className="relative">
            <span className="badge mb-5 inline-flex">
              <Sparkles size={12} /> Join the Community
            </span>
            <h2 className="font-display text-4xl font-black md:text-5xl">
              Ready to Unlock Your{' '}
              <span className="gradient-text">AI Potential?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl muted">
              Join thousands of creators and power-users sharing the world's best AI prompts.
              Start for free — upgrade to Premium for just $5 one-time.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/register"
                className="btn-lime flex items-center gap-2 rounded-2xl px-8 py-3.5 font-black"
              >
                Get Started Free <ArrowRight size={16} />
              </Link>
              <Link
                href="/pricing"
                className="btn-outline flex items-center gap-2 rounded-2xl px-8 py-3.5 font-black"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
