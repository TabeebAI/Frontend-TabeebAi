import React, { useMemo, useState } from "react";
import { useLabtechsList } from "@hooks/api/admin/useLabtechsList";
import { useFreezeLabtech, useUnfreezeLabtech } from "@hooks/api/admin/useAdminStatusActions";
import type { AdminRosterParams, LabtechListItem } from "@services/adminApiService/adminDirectory.api";
import CreateLabtechDialog from "./ui/dialog/CreateLabtechDialog";

type ActiveFilter = "all" | "active" | "inactive";

const LabtechsListPage: React.FC = () => {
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

  const labtechsQuery = useLabtechsList(params);
  const freezeLabtechMutation = useFreezeLabtech();
  const unfreezeLabtechMutation = useUnfreezeLabtech();
  const labtechs = labtechsQuery.data?.results ?? [];
  const totalLabtechs = labtechsQuery.data?.count_labtechs ?? 0;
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

  const getActionMode = (labtech: LabtechListItem) => {
    if (typeof labtech.active === "boolean") {
      return labtech.active ? "freeze" : "unfreeze";
    }
    if (filters.active === "active") return "freeze";
    if (filters.active === "inactive") return "unfreeze";
    return "both";
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-amber-50 p-6 shadow-sm">
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-200/50 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="relative space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
            Labtech Directory
          </span>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            All lab technicians in the system
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Monitor lab tech coverage, regional assignments, and lab ownership
            with quick filtering.
          </p>
        </div>
        <div className="relative mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-indigo-100 bg-white/80 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              Total labtechs
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {totalLabtechs}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-100 bg-white/80 p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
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
              {labtechs.length}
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
              Use a keyword search or filter by active status.
            </p>
          </div>
          <div className="space-y-4">
            <label className="text-sm font-semibold text-slate-700">
              Keyword
              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="Search by name, region, or lab"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Active status
              <select
                value={statusInput}
                onChange={(event) =>
                  setStatusInput(event.target.value as ActiveFilter)
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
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
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:from-indigo-600 hover:to-purple-700"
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
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm text-indigo-800">
            Leave search empty to load the full lab technician directory.
          </div>
        </form>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Labtechs table
              </h2>
              <p className="text-sm text-slate-500">
                {filters.q
                  ? `Matching "${filters.q}"`
                  : "Showing the latest lab technician list."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCreateOpen(true)}
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:from-indigo-600 hover:to-purple-700"
              >
                Add labtech
              </button>
              <button
                type="button"
                onClick={() => labtechsQuery.refetch()}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-900"
              >
                {labtechsQuery.isFetching ? "Refreshing..." : "Refresh"}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">ID</th>
                  <th className="px-4 py-3 font-semibold">Labtech</th>
                  <th className="px-4 py-3 font-semibold">Region</th>
                  <th className="px-4 py-3 font-semibold">Lab name</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {labtechsQuery.isLoading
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
                          <div className="h-6 w-24 rounded-full bg-slate-200" />
                        </td>
                      </tr>
                    ))
                  : labtechsQuery.isError
                    ? (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-4 py-10 text-center text-sm text-slate-500"
                          >
                            Unable to load lab technicians right now. Please
                            try again.
                          </td>
                        </tr>
                      )
                    : labtechs.length > 0
                      ? labtechs.map((labtech) => {
                          const actionMode = getActionMode(labtech);
                          const isFreezing =
                            freezeLabtechMutation.isPending &&
                            freezeLabtechMutation.variables === labtech.id;
                          const isUnfreezing =
                            unfreezeLabtechMutation.isPending &&
                            unfreezeLabtechMutation.variables === labtech.id;
                          const isBusy = isFreezing || isUnfreezing;
                          return (
                            <tr
                              key={labtech.id}
                              className="transition hover:bg-indigo-50/40"
                            >
                              <td className="px-4 py-4 text-sm font-semibold text-slate-900">
                                {labtech.id}
                              </td>
                              <td className="px-4 py-4">
                                <div className="font-semibold text-slate-900">
                                  {labtech.full_name}
                                </div>
                              </td>
                              <td className="px-4 py-4 text-sm text-slate-600">
                                {labtech.region || "N/A"}
                              </td>
                              <td className="px-4 py-4 text-sm text-slate-600">
                                {labtech.lab_name || "N/A"}
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                  {(actionMode === "freeze" ||
                                    actionMode === "both") && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        freezeLabtechMutation.mutate(labtech.id)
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
                                        unfreezeLabtechMutation.mutate(labtech.id)
                                      }
                                      disabled={isBusy}
                                      className="inline-flex items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 transition hover:border-indigo-300 hover:text-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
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
                              colSpan={5}
                              className="px-4 py-10 text-center text-sm text-slate-500"
                            >
                              No lab technicians found for the selected
                              filters.
                            </td>
                          </tr>
                        )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <CreateLabtechDialog
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreated={() => {
          void labtechsQuery.refetch();
        }}
      />
    </div>
  );
};

export default LabtechsListPage;
