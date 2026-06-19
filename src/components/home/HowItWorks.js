'use client';
import { motion } from 'framer-motion';
import { Search, Bookmark, Copy, Rocket } from 'lucide-react';

const STEPS = [
  { Icon: Search, color: 'var(--lime)', step: '01', title: 'Browse & Discover', desc: 'Search thousands of prompts by category, AI tool, or keyword. Filter by difficulty and sort by popularity.' },
  { Icon: Bookmark, color: 'var(--purple)', step: '02', title: 'Save Your Favourites', desc: 'Bookmark any prompt to your personal saved library with one click. Access them anytime from your dashboard.' },
  { Icon: Copy, color: 'var(--cyan)', step: '03', title: 'Copy & Use Instantly', desc: 'Copy any prompt to clipboard with one click. Paste it directly into ChatGPT, Claude, or any AI tool.' },
  { Icon: Rocket, color: 'var(--pink)', step: '04', title: 'Publish Your Own', desc: 'Share your best prompts with the community and grow your creator reputation. Free users get 3 prompts.' },
];

export default function HowItWorks() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="section-label mb-3 block">Simple Steps</span>
          <h2 className="font-display text-4xl font-black md:text-5xl">
            How It <span className="gradient-text">Works</span>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ Icon, color, step, title, desc }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative"
            >
              <div className="hard-card rounded-[2rem] p-6">
                <span className="font-display text-5xl font-black opacity-10">{step}</span>
                <div
                  className="mt-3 grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink"
                  style={{ background: color, color: '#0c1020' }}
                >
                  <Icon size={22} strokeWidth={2.5} />
                </div>
                <h3 className="mt-4 font-display text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm muted leading-relaxed">{desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-2xl font-black muted lg:block">→</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
