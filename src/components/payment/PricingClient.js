'use client';
import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Crown, Check, Sparkles, Lock } from 'lucide-react';
import useAuth from '@/libs/useAuth';
import axiosInstance from '@/libs/api';
import CheckoutForm from '@/components/payment/CheckoutForm';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

const BENEFITS = [
  'Unlimited prompt submissions',
  'Access to all private / premium prompts',
  'Copy premium prompts to clipboard',
  'Review and rate premium prompts',
  'Priority support',
  'Exclusive creator badge',
];

export default function PricingClient() {
  const { user, isAuthenticated, subscription, isLoading } = useAuth();
  const [clientSecret, setClientSecret] = useState('');
  const [loadingIntent, setLoadingIntent] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) router.push('/login?callbackUrl=/pricing');
  }, [isAuthenticated, isLoading]);

  useEffect(() => {
    if (!isAuthenticated) return;
    if (subscription === 'premium') return;
    setLoadingIntent(true);
    axiosInstance.post('/payments/create-payment-intent').then((r) => {
      setClientSecret(r.data.clientSecret);
    }).catch(() => {}).finally(() => setLoadingIntent(false));
  }, [isAuthenticated, subscription]);

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="mx-auto max-w-5xl px-5 py-20">
      <div className="mb-12 text-center">
        <span className="section-label mb-3 block">Upgrade</span>
        <h1 className="font-display text-5xl font-black">
          Go <span className="gradient-text">Premium</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md muted">One-time $5 payment. Unlock everything forever.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Plan details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hard-card rounded-[2rem] p-8"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-[var(--lime)]">
              <Crown size={22} color="#0c1020" />
            </span>
            <div>
              <h2 className="font-display text-xl font-black">Premium Plan</h2>
              <p className="text-xs muted">Lifetime access, one-time payment</p>
            </div>
          </div>

          <div className="mb-6">
            <span className="font-display text-6xl font-black">$5</span>
            <span className="muted text-sm font-semibold"> / one-time</span>
          </div>

          <ul className="space-y-3">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm font-semibold">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--lime)] border-2 border-ink">
                  <Check size={13} color="#0c1020" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Payment form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hard-card rounded-[2rem] p-8"
        >
          {subscription === 'premium' ? (
            <div className="flex min-h-full flex-col items-center justify-center gap-4 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-ink bg-[var(--lime)]">
                <Crown size={32} color="#0c1020" />
              </span>
              <h2 className="font-display text-2xl font-black">You're Premium! 🎉</h2>
              <p className="muted text-sm">You already have lifetime Premium access.</p>
            </div>
          ) : loadingIntent ? (
            <LoadingSpinner label="Preparing checkout…" />
          ) : clientSecret ? (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <h2 className="font-display text-xl font-black mb-6">Complete Payment</h2>
              <p className="muted text-sm mb-6">You're paying for: <strong>PromptGrid AI Premium</strong></p>
              <CheckoutForm clientSecret={clientSecret} />
            </Elements>
          ) : (
            <div className="flex min-h-full items-center justify-center">
              <p className="muted text-sm text-center">
                Please{' '}
                <a href="/login" className="font-black text-[var(--purple)] hover:underline">log in</a>{' '}
                to proceed with payment.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
