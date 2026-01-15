import React from "react";

export default function VisitsTableSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <div className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
        <div className="h-8 w-64 animate-pulse rounded bg-slate-200" />
        <div className="mt-3 h-4 w-96 animate-pulse rounded bg-slate-200" />

        <div className="mt-6 space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
