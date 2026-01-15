export default function ProfileSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
        <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
        <div className="mt-3 h-4 w-96 animate-pulse rounded bg-slate-200" />

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
