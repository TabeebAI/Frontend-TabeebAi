import React, { useMemo, useState } from "react";
import { useDoctorsList } from "@hooks/api/admin/useDoctorsList";
import { useFreezeDoctor, useUnfreezeDoctor } from "@hooks/api/admin/useAdminStatusActions";
import type { AdminRosterParams, DoctorListItem } from "@services/adminApiService/adminDirectory.api";
import CreateDoctorDialog from "./ui/dialog/CreateDoctorDialog";

type ActiveFilter = "all" | "active" | "inactive";

const DoctorsListPage: React.FC = () => {
  const [searchInput, setSearchInput] = useState("");
  const [statusInput, setStatusInput] = useState<ActiveFilter>("all");
  const [filters, setFilters] = useState<{ q: string; active: ActiveFilter }>({
    q: "",
    active: "all",
  });
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const params = useMemo<AdminRosterParams>(
    () => ({
      q: filters.q || undefined,
      active:
        filters.active === "all" ? undefined : filters.active === "active",
    }),
    [filters],
  );

  const doctorsQuery = useDoctorsList(params);
  const freezeDoctorMutation = useFreezeDoctor();
  const unfreezeDoctorMutation = useUnfreezeDoctor();
  const doctors = doctorsQuery.data?.results ?? [];
  const totalDoctors = doctorsQuery.data?.count_doctors ?? 0;
  const activeLabel =
    filters.active === "all"
      ? "All statuses"
      : filters.active === "active"
        ? "Active"
        : "Inactive";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFilters({
      q: searchInput.trim(),
      active: statusInput,
    });
  };

  const handleReset = () => {
    setSearchInput("");
    setStatusInput("all");
    setFilters({ q: "", active: "all" });
  };

  const getActionMode = (doctor: DoctorListItem) => {
    if (typeof doctor.active === "boolean") {
      return doctor.active ? "freeze" : "unfreeze";
    }
    if (filters.active === "active") return "freeze";
    if (filters.active === "inactive") return "unfreeze";
    return "both";
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 shadow-sm">
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="relative space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Doctors Directory
          </span>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            All doctors in the system
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Review verified doctor profiles, regional coverage, and medical
            specialties in one place.
          </p>
        </div>
        <div className="relative mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-emerald-100 bg-white/80 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
              Total doctors
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {totalDoctors}
            </p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white/80 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">
              Active filter
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {activeLabel}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white/80 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Results shown
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-900">
              {doctors.length}
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1.95fr]">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Search and filter
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Narrow the directory by active status or a keyword.
            </p>
          </div>
          <div className="space-y-4">
            <label className="text-sm font-semibold text-slate-700">
              Keyword
              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search by name, region, or specialty"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Active status
              <select
                value={statusInput}
                onChange={(event) =>
                  setStatusInput(event.target.value as ActiveFilter)
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
              >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-200/60 transition hover:from-emerald-600 hover:to-teal-700"
            >
              Apply filters
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900"
            >
              Clear
            </button>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-sm text-emerald-800">
            Use the search field for names, regions, or specialties. Leave
            filters empty to load the full directory.
          </div>
        </form>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Doctors table
              </h2>
              <p className="text-sm text-slate-500">
                {filters.q
                  ? `Matching "${filters.q}"`
                  : "Showing the latest doctor list."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCreateOpen(true)}
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-200/60 transition hover:from-emerald-600 hover:to-teal-700"
              >
                Add doctor
              </button>
              <button
                type="button"
                onClick={() => doctorsQuery.refetch()}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900"
              >
                {doctorsQuery.isFetching ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">ID</th>
                  <th className="px-4 py-3 font-semibold">Doctor</th>
                  <th className="px-4 py-3 font-semibold">Region</th>
                  <th className="px-4 py-3 font-semibold">Specialty</th>
                  <th className="px-4 py-3 font-semibold">Neighborhood</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {doctorsQuery.isLoading
                  ? Array.from({ length: 5 }).map((_, index) => (
                      <tr key={`loading-${index}`} className="animate-pulse">
                        <td className="px-4 py-4">
                          <div className="h-3 w-10 rounded bg-slate-200" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="h-3 w-28 rounded bg-slate-200" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="h-3 w-20 rounded bg-slate-200" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="h-3 w-32 rounded bg-slate-200" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="h-3 w-24 rounded bg-slate-200" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="h-6 w-24 rounded-full bg-slate-200" />
                        </td>
                      </tr>
                    ))
                  : doctorsQuery.isError
                    ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-10 text-center text-sm text-slate-500"
                          >
                            Unable to load doctors right now. Please try again.
                          </td>
                        </tr>
                      )
                    : doctors.length > 0
                      ? doctors.map((doctor) => {
                          const actionMode = getActionMode(doctor);
                          const isFreezing =
                            freezeDoctorMutation.isPending &&
                            freezeDoctorMutation.variables === doctor.id;
                          const isUnfreezing =
                            unfreezeDoctorMutation.isPending &&
                            unfreezeDoctorMutation.variables === doctor.id;
                          const isBusy = isFreezing || isUnfreezing;
                          return (
                            <tr
                              key={doctor.id}
                              className="transition hover:bg-emerald-50/40"
                            >
                              <td className="px-4 py-4 text-sm font-semibold text-slate-900">
                                {doctor.id}
                              </td>
                              <td className="px-4 py-4">
                                <div className="font-semibold text-slate-900">
                                  {doctor.full_name}
                                </div>
                              </td>
                              <td className="px-4 py-4 text-sm text-slate-600">
                                {doctor.region || "N/A"}
                              </td>
                              <td className="px-4 py-4 text-sm text-slate-600">
                                {doctor.specialty || "N/A"}
                              </td>
                              <td className="px-4 py-4 text-sm text-slate-600">
                                {doctor.neighborhood || "N/A"}
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                  {(actionMode === "freeze" ||
                                    actionMode === "both") && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        freezeDoctorMutation.mutate(doctor.id)
                                      }
                                      disabled={isBusy}
                                      className="inline-flex items-center justify-center rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:border-rose-300 hover:text-rose-800 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                      {isFreezing ? "Freezing..." : "Freeze"}
                                    </button>
                                  )}
                                  {(actionMode === "unfreeze" ||
                                    actionMode === "both") && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        unfreezeDoctorMutation.mutate(doctor.id)
                                      }
                                      disabled={isBusy}
                                      className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 transition hover:border-emerald-300 hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                      {isUnfreezing ? "Activating..." : "Activate"}
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      : (
                          <tr>
                            <td
                              colSpan={6}
                              className="px-4 py-10 text-center text-sm text-slate-500"
                            >
                              No doctors found for the selected filters.
                            </td>
                          </tr>
                        )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <CreateDoctorDialog
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => {
          void doctorsQuery.refetch();
        }}
      />
    </div>
  );
};

export default DoctorsListPage;
