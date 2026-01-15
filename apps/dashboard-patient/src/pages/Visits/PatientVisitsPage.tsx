import React, { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  CalendarToday,
  LocalHospital,
  AccessTime,
  CheckCircle,
  ErrorOutline,
  Download,
  // Share,
  // MoreVert,
} from "@mui/icons-material";

import Loader from "@components/ui/Loader";
import ErrorState from "@components/ui/ErrorState";
import PatientSectionHeader from "@shared/ui/sections/PatientSectionHeader";
import { usePatientVisitsQuery } from "./api/usePatientVisits";
import { PatientVisit } from "./model/PatientVisits.types";

type SortField = "createdAt" | "expiresAt" | "doctorName";
type SortDirection = "asc" | "desc";

const formatDateShort = (iso: string | null): string => {
  if (!iso) return "N/A";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "N/A";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

const getStatusInfo = (visit: PatientVisit, now: Date) => {
  if (visit.isPermanent) {
    return {
      label: "Permanent",
      color: "bg-emerald-100 text-emerald-800",
      icon: <CheckCircle className="w-4 h-4" />,
      dotColor: "bg-emerald-500",
    };
  }

  if (!visit.expiresAt) {
    return {
      label: "No expiry",
      color: "bg-gray-100 text-gray-800",
      icon: <AccessTime className="w-4 h-4" />,
      dotColor: "bg-gray-400",
    };
  }

  const exp = new Date(visit.expiresAt);
  const isExpired = exp.getTime() <= now.getTime();

  if (isExpired) {
    return {
      label: "Expired",
      color: "bg-rose-100 text-rose-800",
      icon: <ErrorOutline className="w-4 h-4" />,
      dotColor: "bg-rose-500",
    };
  }

  return {
    label: "Active",
    color: "bg-sky-100 text-sky-800",
    icon: <CheckCircle className="w-4 h-4" />,
    dotColor: "bg-sky-500",
  };
};

const getTestInfo = (visit: PatientVisit) => {
  if (!visit.hasTestRequest) {
    return {
      label: "No test",
      color: "bg-gray-100 text-gray-600",
      icon: null as React.ReactNode,
    };
  }

  return {
    label: visit.testType || "Test Requested",
    color: "bg-violet-100 text-violet-800",
    icon: <LocalHospital className="w-4 h-4" />,
  };
};

const PatientVisitsPage: React.FC = () => {
  const { data, isLoading, isError } = usePatientVisitsQuery();

  const [search, setSearch] = useState("");
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [onlyWithTests, setOnlyWithTests] = useState(false);
  const [sortField, setSortField] = useState<SortField>("createdAt");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [selectedVisit, setSelectedVisit] = useState<number | null>(null);

  const visits = useMemo<PatientVisit[]>(() => data ?? [], [data]);
  const now = useMemo(() => new Date(), []);

  const filteredAndSortedVisits = useMemo<PatientVisit[]>(() => {
    const lower = search.trim().toLowerCase();

    const isActive = (visit: PatientVisit): boolean => {
      if (visit.isPermanent) return true;
      if (!visit.expiresAt) return false;
      const exp = new Date(visit.expiresAt);
      return exp.getTime() > now.getTime();
    };

    let result = visits.filter((visit: PatientVisit) => {
      const matchesSearch =
        !lower ||
        visit.doctorName.toLowerCase().includes(lower) ||
        visit.treatmentName.toLowerCase().includes(lower) ||
        (visit.notes ?? "").toLowerCase().includes(lower);

      const matchesActive = !showActiveOnly || isActive(visit);
      const matchesTests = !onlyWithTests || visit.hasTestRequest;

      return matchesSearch && matchesActive && matchesTests;
    });

    result = result.sort((a: PatientVisit, b: PatientVisit) => {
      let va: string | number = "";
      let vb: string | number = "";

      if (sortField === "doctorName") {
        va = a.doctorName.toLowerCase();
        vb = b.doctorName.toLowerCase();
      } else if (sortField === "createdAt") {
        va = new Date(a.createdAt).getTime();
        vb = new Date(b.createdAt).getTime();
      } else if (sortField === "expiresAt") {
        va = a.expiresAt ? new Date(a.expiresAt).getTime() : 0;
        vb = b.expiresAt ? new Date(b.expiresAt).getTime() : 0;
      }

      if (va < vb) return sortDirection === "asc" ? -1 : 1;
      if (va > vb) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [visits, search, showActiveOnly, onlyWithTests, sortField, sortDirection, now]);

  const handleSortClick = (field: SortField) => {
    if (field === sortField) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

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
        <ErrorState message="Unable to load your visits at the moment." />
      </div>
    );
  }

  const activeVisits = visits.filter((v) => {
    if (v.isPermanent) return true;
    if (!v.expiresAt) return false;
    return new Date(v.expiresAt).getTime() > now.getTime();
  });

  const visitsWithTests = visits.filter((v) => v.hasTestRequest);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/50 to-white p-4 md:p-6">
      {/* Shared header */}
      <PatientSectionHeader
        className="mb-8"
        eyebrow="Medical history"
        title="Patient visits"
        description="Track and manage your medical visits, prescriptions, and test results in one place"
        variant="soft"
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-sky-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Visits</p>
              <h3 className="text-3xl font-bold text-gray-900">
                {visits.length}
              </h3>
            </div>
            <div className="p-3 bg-gradient-to-br from-cyan-100 to-sky-100 rounded-xl">
              <CalendarToday className="text-cyan-600" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className="text-sm text-gray-500">
              {activeVisits.length} active
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-emerald-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Tests Requested</p>
              <h3 className="text-3xl font-bold text-gray-900">
                {visitsWithTests.length}
              </h3>
            </div>
            <div className="p-3 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl">
              <LocalHospital className="text-emerald-600" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className="text-sm text-gray-500">
              Pending results: {visitsWithTests.length}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-violet-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Active Prescriptions</p>
              <h3 className="text-3xl font-bold text-gray-900">
                {activeVisits.length}
              </h3>
            </div>
            <div className="p-3 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl">
              <CheckCircle className="text-violet-600" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className="text-sm text-gray-500">
              {visits.length - activeVisits.length} expired
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Card */}
      <Card className="rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <CardHeader
          title={
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <Typography variant="h6" className="font-bold text-gray-900">
                  Visit History
                </Typography>
                <Typography variant="body2" className="text-gray-500">
                  Search and filter through your medical visits
                </Typography>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <TextField
                    size="small"
                    placeholder="Search visits..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-64"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon className="text-gray-400" />
                        </InputAdornment>
                      ),
                      className: "rounded-xl bg-gray-50 border-0"
                    }}
                  />
                </div>
                <Tooltip title="Filter options">
                  <IconButton
                    size="small"
                    className={`rounded-xl border ${
                      showActiveOnly || onlyWithTests
                        ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white'
                        : 'bg-white text-gray-600 border-gray-300'
                    }`}
                  >
                    <FilterListIcon />
                  </IconButton>
                </Tooltip>
              </div>
            </div>
          }
          className="bg-gradient-to-r from-gray-50 to-white border-b"
        />

        <CardContent className="p-6">
          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setShowActiveOnly((v) => !v)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                showActiveOnly
                  ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active Only
            </button>
            <button
              onClick={() => setOnlyWithTests((v) => !v)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                onlyWithTests
                  ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              With Tests
            </button>
            <button
              onClick={() => {
                setShowActiveOnly(false);
                setOnlyWithTests(false);
                setSearch("");
              }}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all duration-200"
            >
              Clear Filters
            </button>
          </div>

          {/* Table */}
          {filteredAndSortedVisits.length === 0 ? (
            <div className="text-center py-16">
              <div className="mx-auto max-w-md">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-cyan-100 to-sky-100 rounded-full flex items-center justify-center">
                  <CalendarToday className="text-cyan-600 text-4xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No visits found
                </h3>
                <p className="text-gray-500 mb-6">
                  {search || showActiveOnly || onlyWithTests
                    ? "No visits match your current filters. Try adjusting your search or filters."
                    : "You don't have any medical visits recorded yet."}
                </p>
                {(search || showActiveOnly || onlyWithTests) && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setShowActiveOnly(false);
                      setOnlyWithTests(false);
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-sky-500 text-white rounded-full font-medium hover:shadow-lg transition-all duration-200"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => handleSortClick("doctorName")}
                    >
                      <div className="flex items-center gap-1">
                        Doctor
                        {sortField === "doctorName" && (
                          <span className="text-gray-400">
                            {sortDirection === "asc" ? "↑" : "↓"}
                          </span>
                        )}
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Treatment
                    </th>
                    <th
                      className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                      onClick={() => handleSortClick("createdAt")}
                    >
                      <div className="flex items-center gap-1 justify-center">
                        Visit Date
                        {sortField === "createdAt" && (
                          <span className="text-gray-400">
                            {sortDirection === "asc" ? "↑" : "↓"}
                          </span>
                        )}
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Tests
                    </th>
                    {/* <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th> */}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {filteredAndSortedVisits.map((visit) => {
                    const status = getStatusInfo(visit, now);
                    const testInfo = getTestInfo(visit);
                    const isSelected = selectedVisit === visit.id;

                    return (
                      <tr
                        key={visit.id}
                        className={`hover:bg-sky-50/50 transition-colors duration-200 ${
                          isSelected ? 'bg-sky-50/30' : ''
                        }`}
                        onClick={() =>
                          setSelectedVisit((prev) =>
                            prev === visit.id ? null : visit.id
                          )
                        }
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="shrink-0 w-10 h-10 bg-gradient-to-br from-cyan-100 to-sky-100 rounded-full flex items-center justify-center mr-3">
                              <span className="font-bold text-cyan-700">
                                {visit.doctorName.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {visit.doctorName}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">
                            {visit.treatmentName}
                          </div>
                          {visit.recipes && (
                            <div className="text-sm text-gray-500 mt-1 line-clamp-1">
                              {visit.recipes}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="space-y-1">
                            <div className="font-medium text-gray-900">
                              {formatDateShort(visit.createdAt)}
                            </div>
                            <div className="text-sm text-gray-500">
                              {!visit.isPermanent && visit.expiresAt && (
                                <div className="flex items-center gap-1 justify-center">
                                  <AccessTime className="w-3 h-3" />
                                  Expires {formatDateShort(visit.expiresAt)}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 justify-center">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color} flex items-center gap-1`}>
                              {status.icon}
                              {status.label}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${testInfo.color} inline-flex items-center gap-1`}>
                            {testInfo.icon}
                            {testInfo.label}
                          </span>
                        </td>
                        {/* <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Tooltip title="View Details">
                              <button className="p-2 text-gray-500 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              </button>
                            </Tooltip>
                            <Tooltip title="Download Report">
                              <button className="p-2 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                                <Download className="w-5 h-5" />
                              </button>
                            </Tooltip>
                            <Tooltip title="More options">
                              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                                <MoreVert className="w-5 h-5" />
                              </button>
                            </Tooltip>
                          </div>
                        </td> */}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer */}
          {filteredAndSortedVisits.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-sm text-gray-500">
                Showing <span className="font-medium">{filteredAndSortedVisits.length}</span> of{" "}
                <span className="font-medium">{visits.length}</span> visits
              </div>
              <div className="flex items-center gap-4">
                <button className="px-4 py-2 text-sm font-medium text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export All
                </button>
                {/* <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-sky-500 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2">
                  <Share className="w-4 h-4" />
                  Share Report
                </button> */}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Empty state alternative for mobile */}
      {filteredAndSortedVisits.length === 0 && (
        <div className="md:hidden mt-8 bg-gradient-to-br from-cyan-50 to-sky-50 rounded-2xl p-8 text-center border border-cyan-100">
          <CalendarToday className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No visits to display
          </h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your search terms or filters
          </p>
          <button
            onClick={() => {
              setSearch("");
              setShowActiveOnly(false);
              setOnlyWithTests(false);
            }}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-sky-500 text-white rounded-full font-medium hover:shadow-lg transition-all duration-200"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default PatientVisitsPage;
