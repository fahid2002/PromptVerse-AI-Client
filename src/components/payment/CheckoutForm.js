'use client';
import { useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import toast from 'react-hot-toast';
import axiosInstance from '@/libs/api';
import { useRouter } from 'next/navigation';
import useAuth from '@/libs/useAuth';
import { Lock, CreditCard } from 'lucide-react';

export default function CheckoutForm({ clientSecret }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: elements.getElement(CardElement), billing_details: { email: user?.email } },
      });
      if (error) throw new Error(error.message);

      // Confirm with backend (server verifies payment on Stripe and grants premium)
      await axiosInstance.post('/payments/confirm', {
        transactionId: paymentIntent.id,
        email: user.email,
      });

      toast.success('🎉 Premium unlocked! Welcome to PromptGrid AI Premium.');
      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      toast.error(err.message || 'Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-black">Card Details</label>
        <div className="input-box rounded-2xl p-4">
          <CardElement options={{
            style: {
              base: { fontSize: '15px', color: 'var(--ink)', '::placeholder': { color: 'var(--muted)' } },
            },
          }} />
        </div>
      </div>
      <button
        type="submit"
        disabled={!stripe || processing}
        className="btn-lime w-full flex items-center justify-center gap-2 rounded-2xl py-4 font-black text-base disabled:opacity-60"
      >
        <Lock size={16} /> {processing ? 'Processing…' : 'Pay $5.00 — Unlock Premium'}
      </button>
      <p className="text-center text-xs muted flex items-center justify-center gap-1">
        <CreditCard size={12} /> Secured by Stripe. One-time payment. No recurring charges.
      </p>
    </form>
  );
}
