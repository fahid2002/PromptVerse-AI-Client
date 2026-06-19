export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[var(--line)] border-t-[var(--lime)]" />
      <p className="font-display text-sm font-bold muted">{label}</p>
    </div>
  );
}
