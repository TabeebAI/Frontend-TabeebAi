import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Search } from 'lucide-react';

import VisitsHeader from './ui/VisitsHeader';
import VisitsTable from './ui/VisitsTable';
import VisitsTableSkeleton from './ui/VisitsTableSkeleton';
import { useDoctorVisitsQuery } from './api/useDoctorVisits';
import { extractErrorMessage } from '@shared/hooks/api';

const DoctorVisitsPage: React.FC = () => {
  const { data = [], isLoading, isError, error } = useDoctorVisitsQuery();

  const [q, setQ] = useState('');
  const [onlyTests, setOnlyTests] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  useEffect(() => {
    if (isError) toast.error(extractErrorMessage(error));
  }, [isError, error]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return data.filter((r) => {
      const matchesQuery =
        !query ||
        r.patient_name.toLowerCase().includes(query) ||
        r.treatment_name.toLowerCase().includes(query) ||
        String(r.id).includes(query);

      const matchesTest = !onlyTests || r.Test_Request === true;

      return matchesQuery && matchesTest;
    });
  }, [data, q, onlyTests]);

  const total = data.length;
  const testRequests = useMemo(() => data.filter((x) => x.Test_Request).length, [data]);

  // pagination (client-side)
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  useEffect(() => {
    // keep page valid when filter changes
    setPage((p) => Math.min(p, totalPages));
  }, [totalPages]);

  const pageRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  if (isLoading) return <VisitsTableSkeleton />;

  return (
    <div className="mx-auto w-full max-w-full p-4 md:p-6">
      <VisitsHeader total={total} testRequests={testRequests} filtered={filtered.length} />
      <div className="mt-8">
        <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.1),rgba(255,255,255,0.05))] p-6 backdrop-blur-xl shadow-2xl shadow-cyan-500/5 ring-1 ring-white/20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(240,240,240,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(240,240,240,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Filters & Search</h3>
                <p className="text-sm text-slate-500">Refine your visit records</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-400">Records:</span>
                <span className="rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 px-3 py-1 text-xs font-bold text-white">
                  {filtered.length}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {/* Search with floating label */}
              <div className="relative">
                <input
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setPage(1);
                  }}
                  className="peer w-full border-0 !bg-[rgba(255,255,255,0.5)] px-4 pb-3 pt-6 text-slate-900 ring-1 ring-slate-200/50 backdrop-blur-sm transition-all duration-200 placeholder:text-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 rounded-xl"
                  placeholder="Search by patient, treatment, or ID…"
                />
                <label className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-600">
                  Search records
                </label>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 peer-focus:text-cyan-500">
                  <Search className="h-5 w-5" />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {/* Enhanced toggle with icon */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <input
                      type="checkbox"
                      id="test-toggle"
                      checked={onlyTests}
                      onChange={(e) => {
                        setOnlyTests(e.target.checked);
                        setPage(1);
                      }}
                      className="peer sr-only"
                    />
                    <div className="relative h-7 w-14 cursor-pointer rounded-full bg-gradient-to-r from-slate-300 to-slate-200 p-1 shadow-inner transition-all duration-500 before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-r before:from-cyan-500 before:to-teal-500 before:opacity-0 before:transition-opacity before:duration-500 peer-checked:before:opacity-100">
                      <div className="relative h-5 w-5 rounded-full bg-white shadow-lg transition-transform duration-500 peer-checked:translate-x-7">
                        <svg
                          className="absolute inset-0 m-auto h-3 w-3 text-cyan-500 opacity-0 transition-opacity duration-500 peer-checked:opacity-100"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <svg
                          className="absolute inset-0 m-auto h-3 w-3 text-slate-400 opacity-100 transition-opacity duration-500 peer-checked:opacity-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <label
                    htmlFor="test-toggle"
                    className="text-sm font-semibold text-slate-700 cursor-pointer select-none"
                  >
                    Test requests only
                    <span className="block text-xs font-normal text-slate-500">
                      Filter by test requirement
                    </span>
                  </label>
                </div>

                {/* Divider */}
                <div className="h-8 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent"></div>

                {/* Page size selector with pills */}
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-600">Show:</span>
                  <div className="flex rounded-lg bg-white/50 p-1 ring-1 ring-slate-200/50 backdrop-blur-sm">
                    {[8, 12, 20, 40].map((n) => (
                      <button
                        key={n}
                        onClick={() => {
                          setPageSize(n);
                          setPage(1);
                        }}
                        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                          pageSize === n
                            ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-md'
                            : 'text-slate-600 hover:bg-white/50 hover:text-slate-900'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reset button */}
                <button
                  onClick={() => {
                    setQ('');
                    setOnlyTests(false);
                    setPage(1);
                  }}
                  className="ml-auto flex items-center gap-2 rounded-xl bg-gradient-to-r from-slate-100 to-white px-4 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200/60 transition-all duration-200 hover:bg-white hover:shadow-md hover:ring-slate-300 active:scale-95"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Reset filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white/70 p-10 text-center shadow-2xl backdrop-blur-xl">
          <div className="text-lg font-extrabold text-slate-900">No visits found</div>
          <div className="mt-2 text-sm text-slate-600">
            Try changing your filters or search keywords.
          </div>
        </div>
      ) : (
        <>
          <VisitsTable rows={pageRows} />

          {/* Pagination */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-3xl border border-white/60 bg-white/70 p-4 shadow-2xl backdrop-blur-xl sm:flex-row">
            <div className="text-sm font-semibold text-slate-700">
              Page <span className="text-slate-900">{page}</span> of{' '}
              <span className="text-slate-900">{totalPages}</span>
              <span className="ml-2 text-slate-500">({filtered.length} results)</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage(1)}
                disabled={page === 1}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                First
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="rounded-2xl !bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Next
              </button>
              <button
                type="button"
                onClick={() => setPage(totalPages)}
                disabled={page === totalPages}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Last
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DoctorVisitsPage;
