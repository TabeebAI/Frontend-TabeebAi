import React, { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Chip,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  LocalHospital,
  Science,
  Person,
  // Download,
  // Share,
  InfoOutlined,
  QrCode2 as QrCodeIcon,
} from "@mui/icons-material";

import Loader from "@components/ui/Loader";
import ErrorState from "@components/ui/ErrorState";
import PatientSectionHeader from "@shared/ui/sections/PatientSectionHeader";
import { usePatientTestsQuery } from "./api/usePatientTests";
import { PatientTest } from "./model/patientTests.types";
import PatientTestQrDialog from "./ui/dialog/PatientTestQrDialog";

const PatientTestsPage: React.FC = () => {
  const { data, isLoading, isError } = usePatientTestsQuery();

  const tests = useMemo<PatientTest[]>(() => (data ?? []) as PatientTest[], [data]);

  const totalTests = tests.length;
  const uniqueDoctorsCount = useMemo(
    () => new Set(tests.map((t) => t.doctorName)).size,
    [tests]
  );

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center min-h-[60vh]">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-full items-center justify-center min-h-[60vh]">
        <ErrorState message="Unable to load your tests at the moment." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/50 to-white p-4 md:p-6">
      {/* Header */}
      <PatientSectionHeader
        className="mb-8"
        eyebrow="Lab & imaging"
        title="Your medical tests"
        description="Browse tests requested by your doctors and keep an overview of your diagnostics history."
        variant="soft"
        rightSlot={
          <>
            <div className="flex flex-col text-right text-xs md:text-sm">
              <span className="font-medium text-slate-700">Total tests</span>
              <span className="text-cyan-700 text-base font-semibold">
                {totalTests}
              </span>
            </div>
            <div className="flex flex-col text-right text-xs md:text-sm">
              <span className="font-medium text-slate-700">
                Different doctors
              </span>
              <span className="text-cyan-700 text-base font-semibold">
                {uniqueDoctorsCount}
              </span>
            </div>
          </>
        }
      />

      {/* Empty state */}
      {totalTests === 0 && (
        <div className="mt-8 flex items-center justify-center">
          <div className="max-w-md rounded-3xl border border-dashed border-cyan-200 bg-gradient-to-br from-cyan-50 to-sky-50 px-8 py-10 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
              <Science className="text-cyan-500" fontSize="large" />
            </div>
            <h2 className="mb-2 text-xl font-semibold text-slate-900">
              No tests available
            </h2>
            <p className="mb-4 text-sm text-slate-600">
              You don&apos;t have any lab or imaging tests recorded yet. Once a
              doctor requests a test, it will appear here.
            </p>
            <p className="text-xs text-slate-500">
              If you think this is a mistake, contact your clinic or doctor for
              more information.
            </p>
          </div>
        </div>
      )}

      {/* Tests grid */}
      {totalTests > 0 && (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tests.map((test) => (
            <TestCard key={test.id} test={test} />
          ))}
        </section>
      )}
    </div>
  );
};

type TestCardProps = {
  test: PatientTest;
};

const TestCard: React.FC<TestCardProps> = ({ test }) => {
  const [qrOpen, setQrOpen] = useState(false);

  const doctorInitial =
    test.doctorName?.trim()?.charAt(0)?.toUpperCase() ?? "D";

  return (
    <>
      <Card className="rounded-2xl shadow-md border border-slate-100 hover:shadow-xl transition-shadow duration-300 bg-white/95">
        <CardHeader
          className="border-b border-slate-100 bg-gradient-to-r from-white to-sky-50/60"
          title={
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-100 to-sky-100 text-cyan-700 font-semibold">
                {doctorInitial}
              </div>
              <div className="flex flex-col">
                <Typography
                  variant="subtitle1"
                  className="font-semibold text-slate-900"
                >
                  {test.testType}
                </Typography>
                <Typography
                  variant="body2"
                  className="text-slate-500 flex items-center gap-1"
                >
                  <Person fontSize="small" className="text-slate-400" />
                  {test.doctorName}
                </Typography>
              </div>
            </div>
          }
          action={
            <Tooltip title="More info">
              <IconButton size="small">
                <InfoOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          }
        />

        <CardContent className="space-y-4">
          {/* Tags / meta */}
          <div className="flex flex-wrap gap-2">
            <Chip
              size="small"
              icon={<LocalHospital fontSize="small" />}
              label="Test requested"
              className="bg-emerald-50 text-emerald-700 [&_.MuiChip-icon]:text-emerald-500"
            />
            <Chip
              size="small"
              label={`ID: ${test.id}`}
              className="bg-slate-100 text-slate-600"
            />
          </div>

          <Typography variant="body2" className="text-slate-500 text-sm">
            Once the lab or imaging center attaches results, they will be
            available from your doctor or clinic.
          </Typography>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <Typography variant="caption" className="text-slate-400">
              Test reference: #{test.id}
            </Typography>
            <div className="flex items-center gap-1">
              {/* QR button */}
              <Tooltip title="Show visit QR">
                <IconButton
                  size="small"
                  className="hover:bg-sky-50 text-sky-600"
                  onClick={() => setQrOpen(true)}
                >
                  <QrCodeIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              {/* <Tooltip title="Download result (when available)">
                <IconButton
                  size="small"
                  className="hover:bg-emerald-50 text-emerald-600"
                >
                  <Download fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Share test details">
                <IconButton
                  size="small"
                  className="hover:bg-cyan-50 text-cyan-600"
                >
                  <Share fontSize="small" />
                </IconButton>
              </Tooltip> */}
            </div>
          </div>
        </CardContent>
      </Card>

      <PatientTestQrDialog
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        visitId={test.id}
        testName={test.testType}
        doctorName={test.doctorName}
      />
    </>
  );
};

export default PatientTestsPage;
