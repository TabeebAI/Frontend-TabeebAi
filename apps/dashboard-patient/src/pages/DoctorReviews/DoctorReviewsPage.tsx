import React, { useState } from 'react';
import { LocalHospital, Person, StarBorder, QrCode2 as QrCodeIcon } from '@mui/icons-material';

import Loader from '@components/ui/Loader';
import ErrorState from '@components/ui/ErrorState';
import PatientSectionHeader from '@shared/ui/sections/PatientSectionHeader';

import { useDoctorReviewsQuery } from './api/useDoctorReviews';
import type { DoctorReview } from './model/doctorReviews.types';
import DoctorVisitQrDialog from './ui/dialog/DoctorVisitQrDialog';

const DoctorReviewsPage: React.FC = () => {
  const { data, isLoading, isError } = useDoctorReviewsQuery();
  const doctors: DoctorReview[] = data ?? [];

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <ErrorState message="Unable to load your doctors at the moment." />
      </div>
    );
  }

  const hasDoctors = doctors.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/60 via-white to-slate-50 p-4 md:p-6">
      <PatientSectionHeader
        eyebrow="Care team"
        title="Your doctors"
        description="Overview of the doctors who have handled your visits and treatments."
      />

      {!hasDoctors ? (
        <EmptyDoctorsState />
      ) : (
        <section className="mt-6 space-y-4">
          {/* Small stats bar */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-sky-100 bg-white/80 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-sky-600">
                    Total doctors
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">{doctors.length}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-100 to-cyan-100">
                  <Person className="text-sky-600" fontSize="small" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
                    Specializations
                  </p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    {new Set(doctors.map((d) => d.specialization)).size}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100">
                  <LocalHospital className="text-emerald-600" fontSize="small" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-violet-100 bg-white/80 p-4 shadow-sm sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-violet-600">
                    Relationship
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Keep track of the specialists who know your medical history.
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-purple-100">
                  <StarBorder className="text-violet-600" fontSize="small" />
                </div>
              </div>
            </div>
          </div>

          {/* Cards grid */}
          <div className="grid gap-5 pt-2 sm:grid-cols-2 xl:grid-cols-3">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

type DoctorCardProps = {
  doctor: DoctorReview;
};

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const initial = doctor.doctorName.trim().charAt(0).toUpperCase() || 'D';
  const [qrOpen, setQrOpen] = useState(false);

  return (
    <>
      <article className="group flex flex-col rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-xl">
        {/* Top row: avatar + name */}
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-cyan-100 text-base font-semibold text-sky-700 shadow-inner">
            {initial}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Doctor</p>
            <h3 className="text-sm font-semibold text-slate-900 md:text-base">
              {doctor.doctorName}
            </h3>
          </div>
        </div>

        {/* Specialization pill */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-[13px] font-medium text-sky-800">
          <LocalHospital fontSize="inherit" className="text-sky-500" />
          <span>{doctor.specialization}</span>
        </div>

        {/* Body text */}
        <p className="mb-4 text-xs text-slate-500 md:text-sm">
          This specialist is part of your care team. They may appear in your visits, tests, and
          medical records.
        </p>

        {/* Footer actions */}
        <div className="mt-auto flex items-center justify-between pt-3 text-xs text-slate-400">
          <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
            Linked to your history
          </span>
          <button
            type="button"
            onClick={() => setQrOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-sky-600! px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm transition hover:bg-sky-700 hover:shadow-md"
          >
            <QrCodeIcon sx={{ fontSize: 16 }} />
            Show visit QR
          </button>
        </div>
      </article>

      <DoctorVisitQrDialog
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        visitId={doctor.id}
        doctorName={doctor.doctorName}
      />
    </>
  );
};

const EmptyDoctorsState: React.FC = () => (
  <section className="mt-6 flex min-h-[40vh] items-center justify-center">
    <div className="mx-auto max-w-md rounded-3xl border border-dashed border-sky-200 bg-sky-50/60 px-6 py-10 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
        <LocalHospital className="text-sky-500" />
      </div>
      <h2 className="mb-2 text-lg font-semibold text-slate-900">No doctors found yet</h2>
      <p className="mb-4 text-sm text-slate-600">
        Once you have visits or tests in the system, the doctors you see will appear here
        automatically.
      </p>
      <p className="text-xs text-slate-500">Check back after your next appointment.</p>
    </div>
  </section>
);

export default DoctorReviewsPage;
