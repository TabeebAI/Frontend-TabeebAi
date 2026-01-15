import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

import VisitSessionHeader from "@shared/visit/ui/VisitSessionHeader";
import VisitSessionForm from "@shared/visit/ui/VisitSessionForm";
import { decodeVisitJwt } from "@shared/visit/utils/decodeVisitJwt";
import { useCompleteVisitByTokenMutation } from './api/useVisitComplete';
import type { VisitCompletePayload } from './model/visitComplete.types';

const VisitCompletePage: React.FC = () => {
  const navigate = useNavigate();
  const { token } = useParams<{ token: string }>();

  const safeToken = token ?? '';
  const decoded = useMemo(() => decodeVisitJwt(safeToken), [safeToken]);
  const { mutateAsync, isPending } = useCompleteVisitByTokenMutation(safeToken);

  const submit = async (payload: VisitCompletePayload) => {
    await mutateAsync(payload);
    toast.success('Visit completed.');
    navigate('/dashboard/visits', { replace: true });
  };

  if (!token) {
    return (
      <div className="mx-auto w-full max-w-3xl p-6">
        <div className="rounded-3xl border border-slate-200 bg-white/70 p-10 text-center shadow-2xl backdrop-blur-xl">
          <div className="text-xl font-extrabold text-slate-900">No QR token found</div>
          <div className="mt-2 text-sm text-slate-600">
            Scan a patient visit QR to complete the visit.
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

  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <VisitSessionHeader token={safeToken} decoded={decoded} variant="complete" />
      <VisitSessionForm isSubmitting={isPending} onSubmit={submit} submitLabel="Complete visit" />
    </div>
  );
};

export default VisitCompletePage;
