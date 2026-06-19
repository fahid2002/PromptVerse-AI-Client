'use client';
import { motion } from 'framer-motion';
import { Shield, Zap, Users, Star, Lock, Globe } from 'lucide-react';

const FEATURES = [
  { Icon: Zap, color: 'var(--lime)', title: 'Instant Productivity', desc: 'Copy battle-tested prompts and start getting better AI results in seconds — no prompt-engineering degree required.' },
  { Icon: Users, color: 'var(--purple)', title: 'Community Driven', desc: 'Real creators, real reviews. Every prompt is community-rated so the best ones always bubble to the top.' },
  { Icon: Shield, color: 'var(--cyan)', title: 'Moderated Quality', desc: 'Our admin team reviews every submission before it goes live. No spam, no junk prompts — ever.' },
  { Icon: Star, color: 'var(--pink)', title: 'Review & Rating System', desc: 'Rate prompts you\'ve used. Detailed reviews help the community make smarter choices.' },
  { Icon: Lock, color: 'var(--lime)', title: 'Premium Exclusives', desc: 'Unlock a curated library of premium private prompts with a one-time $5 subscription.' },
  { Icon: Globe, color: 'var(--purple)', title: 'Multi-Tool Support', desc: 'Prompts for ChatGPT, Gemini, Claude, Midjourney, DALL·E, Stable Diffusion and more.' },
];

export default function WhyChooseUs() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="section-label mb-3 block">Why PromptGrid AI</span>
          <h2 className="font-display text-4xl font-black md:text-5xl">
            Built for <span className="gradient-text">AI Power Users</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl muted">
            Everything you need to find, save and share AI prompts — in one beautifully simple platform.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ Icon, color, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="soft-card rounded-[2rem] p-6"
            >
              <div
                className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink"
                style={{ background: color, color: '#0c1020' }}
              >
                <Icon size={22} strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-lg font-black">{title}</h3>
              <p className="mt-2 text-sm muted leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
