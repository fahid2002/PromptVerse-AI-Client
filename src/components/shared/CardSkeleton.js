export default function CardSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="hard-card rounded-[2rem] p-5">
          <div className="skeleton h-36 w-full rounded-2xl" />
          <div className="skeleton mt-4 h-5 w-3/4 rounded-lg" />
          <div className="skeleton mt-3 h-4 w-1/2 rounded-lg" />
          <div className="skeleton mt-5 h-9 w-full rounded-xl" />
        </div>
      ))}
    </div>
  );
}
