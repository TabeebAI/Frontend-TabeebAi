import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import SessionUploadHeader from './ui/SessionUploadHeader';
import SessionUploadForm from './ui/SessionUploadForm';
import { decodeVisitJwt } from "@shared/visit/utils/decodeVisitJwt";
import { useSessionUploadMutation } from './api/useSessionUpload';


const SessionUploadPage: React.FC = () => {
  const navigate = useNavigate();
  const { token } = useParams<{ token: string }>();

  const safeToken = token ?? '';
  const decoded = useMemo(() => decodeVisitJwt(safeToken), [safeToken]);
  const { mutateAsync, isPending } = useSessionUploadMutation(safeToken);

  if (!token) {
    return (
      <div className="mx-auto w-full max-w-3xl p-6">
        <div className="rounded-3xl border border-slate-200 bg-white/70 p-10 text-center shadow-2xl backdrop-blur-xl">
          <div className="text-xl font-extrabold text-slate-900">No active session</div>
          <div className="mt-2 text-sm text-slate-600">
            There’s no new session to upload right now. Scan a session QR to continue.
          </div>
          <button
            onClick={() => navigate('/dashboard/scan-visit')}
            className="mt-6 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
          >
            Go to Scan QR
          </button>
        </div>
      </div>
    );
  }

  // Optional: show “expired” state nicely
  const isExpired = decoded?.exp ? Date.now() > decoded.exp * 1000 : false;
  if (isExpired) {
    return (
      <div className="mx-auto w-full max-w-3xl p-6">
        <div className="rounded-3xl border border-slate-200 bg-white/70 p-10 text-center shadow-2xl backdrop-blur-xl">
          <div className="text-xl font-extrabold text-slate-900">Session expired</div>
          <div className="mt-2 text-sm text-slate-600">
            This session token is no longer valid. Please scan a fresh QR.
          </div>
          <button
            onClick={() => navigate('/dashboard/scan-visit')}
            className="mt-6 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white"
          >
            Scan again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <SessionUploadHeader token={token} decoded={decoded} />
      <SessionUploadForm
        isSubmitting={isPending}
        onSubmit={async (payload) => {
          await mutateAsync(payload);
          navigate('/dashboard/laptech-sessions', { replace: true });
        }}
      />
    </div>
  );
};

export default SessionUploadPage;
