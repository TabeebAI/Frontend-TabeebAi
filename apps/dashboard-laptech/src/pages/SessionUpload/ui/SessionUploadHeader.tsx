import React from "react";
import { FileUp, QrCode, ShieldCheck } from "lucide-react";
import type { SessionJwtPayload } from "../model/sessionUpload.types";

export default function SessionUploadHeader({
  token,
  decoded,
}: {
  token: string;
  decoded?: SessionJwtPayload | null;
}) {
  const sessionId = decoded?.session_id;
  const exp = decoded?.exp ? new Date(decoded.exp * 1000) : null;

  const tokenPreview = token.length > 20 ? `${token.slice(0, 10)}...${token.slice(-6)}` : token;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-2xl backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-sky-500/10 to-indigo-500/10" />
      <div className="relative p-6 md:p-8">
        <div className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/60 px-3 py-2 text-xs font-extrabold uppercase tracking-wide text-slate-700">
          <QrCode className="h-4 w-4 text-teal-700" />
          Session upload
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
          Upload lab analysis file
        </h1>

        <p className="mt-1 text-sm text-slate-600">
          Attach the PDF/report and write a short explanation — then submit.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {sessionId ? (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-bold text-emerald-800">
              <ShieldCheck className="mr-2 inline h-4 w-4" />
              Session ID: #{sessionId}
            </span>
          ) : null}

          {exp ? (
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700">
              Expires: {exp.toLocaleString()}
            </span>
          ) : null}

          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700">
            Token: {tokenPreview}
          </span>

          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 font-semibold text-slate-700">
            <FileUp className="mr-2 inline h-4 w-4 text-teal-700" />
            PDF / report
          </span>
        </div>
      </div>
    </div>
  );
}
