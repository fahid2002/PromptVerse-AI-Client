import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <div className="hard-card max-w-md w-full rounded-[2.5rem] p-12">
        <div className="font-display text-8xl font-black gradient-text mb-4">404</div>
        <h1 className="font-display text-2xl font-black mb-3">Page Not Found</h1>
        <p className="muted text-sm mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/" className="btn-lime inline-block rounded-2xl px-8 py-3.5 font-black">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
