import React from "react";
import { QrCode, ShieldCheck } from "lucide-react";

export default function ScanEmptyState({
  onStart,
  onPasteOpen,
}: {
  onStart: () => void;
  onPasteOpen: (tokenOrUrl: string) => void;
}) {
  const [value, setValue] = React.useState("");

  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-8 shadow-2xl backdrop-blur-xl">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
          <QrCode className="h-6 w-6" />
        </div>
        <div>
          <div className="text-xl font-extrabold text-slate-900">Start a new visit</div>
          <div className="mt-1 text-sm text-slate-600">
            Scan the patient’s QR to open the visit form. If there’s no new visit right now,
            you can come back later — nothing breaks, no scary errors.
          </div>

          <div className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">
            <ShieldCheck className="h-4 w-4" />
            Secure token-based visit session
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 md:flex-row">
        <button
          onClick={onStart}
          className="rounded-2xl bg-teal-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 hover:bg-teal-700"
        >
          Open Camera Scanner
        </button>

        <div className="flex w-full items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Copy & Paste URL in the field or scanned QR…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          <button
            onClick={() => onPasteOpen(value)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white"
          >
            Open
          </button>
        </div>
      </div>
    </div>
  );
}
