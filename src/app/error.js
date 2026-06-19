'use client';
import Link from 'next/link';

export default function ErrorPage({ error, reset }) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <div className="hard-card max-w-md w-full rounded-[2.5rem] p-12">
        <div className="font-display text-6xl font-black mb-4">⚠️</div>
        <h1 className="font-display text-2xl font-black mb-3">Something went wrong</h1>
        <p className="muted text-sm mb-8">{error?.message || 'An unexpected error occurred.'}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={reset} className="btn-lime rounded-2xl px-6 py-3 font-black text-sm">
            Try Again
          </button>
          <Link href="/" className="btn-outline rounded-2xl px-6 py-3 font-black text-sm">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
