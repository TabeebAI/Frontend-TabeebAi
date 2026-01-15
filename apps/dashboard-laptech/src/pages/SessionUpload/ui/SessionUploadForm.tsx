import React, { useMemo, useState } from "react";
import { FileText, UploadCloud } from "lucide-react";
import type { SessionUploadPayload } from "../model/sessionUpload.types";

export default function SessionUploadForm({
  isSubmitting,
  onSubmit,
}: {
  isSubmitting: boolean;
  onSubmit: (payload: SessionUploadPayload) => Promise<void> | void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [Analysis_Explanation, setExplanation] = useState("");

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!file) e.file = "Please attach a file.";
    if (!Analysis_Explanation.trim()) e.Analysis_Explanation = "Please write an explanation.";
    return e;
  }, [file, Analysis_Explanation]);

  const canSubmit = Object.keys(errors).length === 0 && !isSubmitting;

  return (
    <div className="mt-6 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
      {/* File */}
      <div>
        <label className="mb-2 block text-sm font-extrabold text-slate-800">File</label>

        <label className="group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition hover:border-teal-300 hover:bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-700">
              <UploadCloud className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">
                {file ? file.name : "Choose a file (PDF/report)"}
              </div>
              <div className="text-xs text-slate-600">
                {file ? `${Math.round(file.size / 1024)} KB` : "Click to browse files"}
              </div>
            </div>
          </div>

          <input
            type="file"
            className="hidden"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>

        {errors.file ? <p className="mt-2 text-xs font-semibold text-rose-600">{errors.file}</p> : null}
      </div>

      {/* Explanation */}
      <div className="mt-5">
        <label className="mb-2 block text-sm font-extrabold text-slate-800">
          Analysis explanation
        </label>
        <div className="relative">
          <div className="pointer-events-none absolute left-4 top-4 text-slate-400">
            <FileText className="h-5 w-5" />
          </div>
          <textarea
            value={Analysis_Explanation}
            onChange={(e) => setExplanation(e.target.value)}
            rows={5}
            className={`w-full resize-none rounded-2xl border bg-white py-3 pl-12 pr-4 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 ${
              errors.Analysis_Explanation ? "border-rose-300" : "border-slate-200"
            }`}
            placeholder="اكتب شرح التحليل هنا..."
          />
        </div>
        {errors.Analysis_Explanation ? (
          <p className="mt-2 text-xs font-semibold text-rose-600">{errors.Analysis_Explanation}</p>
        ) : null}
      </div>

      {/* Submit */}
      <button
        type="button"
        disabled={!canSubmit}
        onClick={() => file && onSubmit({ file, Analysis_Explanation: Analysis_Explanation.trim() })}
        className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-teal-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-teal-500/25 transition bg-teal-700! hover:-translate-y-0.5 hover:bg-teal-700 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Uploading..." : "Upload analysis"}
      </button>
    </div>
  );
}
