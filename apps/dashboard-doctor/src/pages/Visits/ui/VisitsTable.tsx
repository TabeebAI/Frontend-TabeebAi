import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { DoctorVisit } from "../model/doctorVisits.types";

function formatDate(iso: string) {
  const d = new Date(iso);
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

type Props = {
  rows: DoctorVisit[];
};

export default function VisitsTable({ rows }: Props) {
  return (
    <div className="mt-6 overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-2xl backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="sticky top-0 z-10 bg-white/90 backdrop-blur">
            <tr className="border-b border-slate-200">
              <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                ID
              </th>
              <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Patient
              </th>
              <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Treatment
              </th>
              <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Created
              </th>
              <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Test request
              </th>
              <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Test type
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200">
            {rows.map((r) => (
              <tr
                key={r.id}
                className="transition hover:bg-slate-50/80"
              >
                <td className="px-5 py-4 text-sm font-bold text-slate-900">
                  #{r.id}
                </td>

                <td className="px-5 py-4">
                  <div className="font-semibold text-slate-900">{r.patient_name}</div>
                  <div className="text-xs text-slate-500">Patient</div>
                </td>

                <td className="px-5 py-4">
                  <div className="font-semibold text-slate-900">{r.treatment_name}</div>
                  <div className="text-xs text-slate-500">Plan</div>
                </td>

                <td className="px-5 py-4 text-sm text-slate-700">
                  {formatDate(r.created)}
                </td>

                <td className="px-5 py-4">
                  {r.Test_Request ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" />
                      Yes
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800">
                      <XCircle className="h-4 w-4" />
                      No
                    </span>
                  )}
                </td>

                <td className="px-5 py-4 text-sm text-slate-700">
                  {r.Type_of_Test ? (
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-800">
                      {r.Type_of_Test}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
