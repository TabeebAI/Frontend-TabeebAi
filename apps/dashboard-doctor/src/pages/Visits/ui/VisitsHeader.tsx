import React from "react";
import { CalendarDays, FlaskConical, Users } from "lucide-react";

type Props = {
  total: number;
  testRequests: number;
  filtered: number;
};

export default function VisitsHeader({ total, testRequests, filtered }: Props) {
  return (
   <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/95 shadow-2xl sm:border-white/60 sm:bg-white/70 sm:backdrop-blur-xl">
  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(20,184,166,.2),rgba(56,189,248,.2),rgba(99,102,241,.2))]" />
      <div className="relative p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              Visits
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Track patient visits, test requests, and treatment plans.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-4 sm:border-white/60 sm:bg-white/60">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <CalendarDays className="h-4 w-4 text-teal-700" />
                Total visits
              </div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900">{total}</div>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-4 sm:border-white/60 sm:bg-white/60">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FlaskConical className="h-4 w-4 text-teal-700" />
                Test requests
              </div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900">{testRequests}</div>
            </div>

            <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-4 sm:border-white/60 sm:bg-white/60">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Users className="h-4 w-4 text-teal-700" />
                Showing
              </div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900">{filtered}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
