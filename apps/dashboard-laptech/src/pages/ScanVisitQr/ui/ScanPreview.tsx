import React from "react";
import { CameraOff, X } from "lucide-react";

export default function ScanPreview({
  error,
  onClose,
  videoRef,
}: {
  error?: string | null;
  onClose: () => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
}) {
  return (
    <div className="mt-6 overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <div className="text-sm font-extrabold text-slate-900">Camera Scanner</div>
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
        >
          <X className="h-4 w-4" />
          Close
        </button>
      </div>

      {error ? (
        <div className="p-8 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-rose-50 text-rose-700">
            <CameraOff className="h-6 w-6" />
          </div>
          <div className="text-lg font-extrabold text-slate-900">Camera not available</div>
          <div className="mt-2 text-sm text-slate-600">{error}</div>
        </div>
      ) : (
        <div className="bg-black">
          <video ref={videoRef} className="h-[420px] w-full object-cover" playsInline />
        </div>
      )}

      <div className="px-5 py-4 text-xs text-slate-600">
        Tip: aim the QR inside the frame and hold steady for a second.
      </div>
    </div>
  );
}
