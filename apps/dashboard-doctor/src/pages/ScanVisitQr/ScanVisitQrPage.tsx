import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScanEmptyState from '../VisitToken/ui/ScanEmptyState';
import ScanPreview from '../VisitToken/ui/ScanPreview';

type BarcodeDetectorCtor = new (options: { formats: string[] }) => {
  detect: (source: CanvasImageSource) => Promise<Array<{ rawValue?: string }>>;
};

declare global {
  interface Window {
    BarcodeDetector?: BarcodeDetectorCtor;
  }
}

type VisitRoute = {
  token: string;
  mode: 'token' | 'complete';
};

function extractTokenFromValue(value: string): VisitRoute | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const tokenMatch = trimmed.match(/\/visit\/token\/([^/]+)\/?$/);
  const completeMatch = trimmed.match(/\/visit\/complete\/([^/]+)\/?$/);

  if (tokenMatch?.[1]) return { token: tokenMatch[1], mode: 'token' };
  if (completeMatch?.[1]) return { token: completeMatch[1], mode: 'complete' };

  if (trimmed.split('.').length === 3) return { token: trimmed, mode: 'token' };

  return null;
}

const ScanVisitQrPage: React.FC = () => {
  const navigate = useNavigate();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const detectorSupported = useMemo(
    () => typeof window !== 'undefined' && 'BarcodeDetector' in window,
    []
  );

  useEffect(() => {
    if (!isOpen) return;

    let stream: MediaStream | null = null;
    let raf = 0;
    let stopped = false;

    const stop = () => {
      stopped = true;
      cancelAnimationFrame(raf);
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };

    const start = async () => {
      try {
        setErr(null);

        if (!detectorSupported || !window.BarcodeDetector) {
          setErr(
            'QR scanning is not supported in this browser. Use the phone camera or paste the token.'
          );
          return;
        }

        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });

        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });

        if (!videoRef.current) return;

        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        if (!canvasRef.current) canvasRef.current = document.createElement('canvas');

        const tick = async () => {
          if (stopped) return;
          const video = videoRef.current;
          const canvas = canvasRef.current;
          if (!video || !canvas) return;

          const w = video.videoWidth;
          const h = video.videoHeight;

          if (w && h) {
            canvas.width = w;
            canvas.height = h;

            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(video, 0, 0, w, h);
              const codes = await detector.detect(canvas);
              const raw = codes?.[0]?.rawValue as string | undefined;

              if (raw) {
                const visit = extractTokenFromValue(raw);
                if (visit) {
                  stop();
                  setIsOpen(false);
                  navigate(`/visit/${visit.mode}/${visit.token}`, { replace: true });
                  return;
                }
              }
            }
          }

          raf = requestAnimationFrame(tick);
        };

        raf = requestAnimationFrame(tick);
      } catch (e: unknown) {
        const message =
          e instanceof Error
            ? e.message
            : 'Could not access camera. Please allow camera permissions.';
        setErr(message);
      }
    };

    start();
    return () => stop();
  }, [isOpen, detectorSupported, navigate]);

  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <div className="mb-6">
        <div className="text-2xl font-extrabold text-slate-900">Scan QR</div>
        <div className="mt-1 text-sm text-slate-600">
          Use the camera to scan a patient visit QR and open the visit form.
        </div>
      </div>

      {!isOpen ? (
        <ScanEmptyState
          onStart={() => setIsOpen(true)}
          onPasteOpen={(v) => {
            const visit = extractTokenFromValue(v);
            if (visit) navigate(`/visit/${visit.mode}/${visit.token}`);
          }}
        />
      ) : (
        <ScanPreview error={err} onClose={() => setIsOpen(false)} videoRef={videoRef} />
      )}
    </div>
  );
};

export default ScanVisitQrPage;
