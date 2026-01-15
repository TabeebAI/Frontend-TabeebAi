import React from "react";
import { BadgeCheck, CheckCircle2, QrCode, Sparkles } from "lucide-react";
import type { VisitJwtPayload } from "../model/visitShared.types";

type VisitFlowVariant = "start" | "complete";

type Props = {
  token: string;
  decoded?: VisitJwtPayload | null;
  variant?: VisitFlowVariant;
};

export default function VisitSessionHeader({ token, decoded, variant = "start" }: Props) {
  const visitId = decoded?.visit_id;
  const exp = decoded?.exp ? new Date(decoded.exp * 1000) : null;

  const copy =
    variant === "complete"
      ? {
          badge: "Complete visit",
          title: "Finalize patient visit",
          subtitle: "Review the visit notes, treatment plan, and any requested labs before closing.",
          highlight: "Visit ready to complete",
        }
      : {
          badge: "QR visit session",
          title: "New visit submission",
          subtitle: "Fill the visit notes, treatment plan, and optional lab test request, then submit.",
          highlight: "Token detected",
        };

  const HighlightIcon = variant === "complete" ? CheckCircle2 : Sparkles;

  const tokenPreview =
    token.length > 20 ? `${token.slice(0, 10)}...${token.slice(-6)}` : token || "N/A";

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-2xl backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-sky-500/10 to-indigo-500/10" />
      <div className="relative p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/60 px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-700">
              <QrCode className="h-4 w-4 text-teal-700" />
              {copy.badge}
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              {copy.title}
            </h1>

            <p className="mt-1 text-sm text-slate-600">{copy.subtitle}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              {visitId ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-bold text-emerald-800">
                  <BadgeCheck className="h-4 w-4" />
                  Visit ID: #{visitId}
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700">
                  <HighlightIcon className="h-4 w-4 text-teal-700" />
                  {copy.highlight}
                </span>
              )}

              {exp ? (
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700">
                  Expires: {exp.toLocaleString()}
                </span>
              ) : null}

              <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700">
                Token: {tokenPreview}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
