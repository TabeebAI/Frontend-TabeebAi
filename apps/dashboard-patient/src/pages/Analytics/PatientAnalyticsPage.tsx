import React, { useState } from "react";
import { Alert, Box, Button, Grid, Stack } from "@mui/material";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import BloodtypeRoundedIcon from "@mui/icons-material/BloodtypeRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import TimelineRoundedIcon from "@mui/icons-material/TimelineRounded";

import Loader from "@components/ui/Loader";
import ErrorState from "@components/ui/ErrorState";

import { formatViennaDateYYYYMMDD, percent } from "./model/patientAnalytics.utils";
import AnalyticsHeader from "./ui/AnalyticsHeader";
import MetricCard from "./ui/MetricCard";

import HeartRateChart from "./ui/charts/HeartRateChart";
import BloodPressureChart from "./ui/charts/BloodPressureChart";
import RiskTrendChart from "./ui/charts/RiskTrendChart";
import RiskDonut from "./ui/charts/RiskDonut";

import {
  useBpWatchQuery,
  useGraphDataQuery,
  useHeartWatchQuery,
  usePredictionQuery,
} from "./api/usePatientAnalytics";

import { PATIENT_ID_STORAGE_KEY } from "@shared/config/storageKeys";

const DEFAULT_DEVICE = "25:08:08:14:01:65";

const PatientAnalyticsPage: React.FC = () => {
  const [patientId] = useState(() => {
    if (typeof window === "undefined") return 0;
    const raw = window.localStorage.getItem(PATIENT_ID_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  });

  const [isHeartEnabled, setIsHeartEnabled] = useState(false);
  const [isBpEnabled, setIsBpEnabled] = useState(false);
  const [device] = useState(DEFAULT_DEVICE);
  const [date, setDate] = useState(formatViennaDateYYYYMMDD());

  const heartQ = useHeartWatchQuery(patientId, device, isHeartEnabled);
  const bpQ = useBpWatchQuery(patientId, device, isBpEnabled);
  const predQ = usePredictionQuery(patientId);
  const graphQ = useGraphDataQuery(patientId, date);

  const refreshingAll =
    heartQ.isFetching || bpQ.isFetching || predQ.isFetching || graphQ.isFetching;

  const latestRisk = predQ.data?.prediction;
  const riskProb = latestRisk?.TenYearCHD_Prob ?? 0;

  const heartValue = heartQ.data?.latest_data?.hr;
  const bpSys = bpQ.data?.latest_data?.systolic;
  const bpDia = bpQ.data?.latest_data?.diastolic;

  const onRefreshAll = async () => {
    const shouldEnableHeart = !isHeartEnabled;
    const shouldEnableBp = !isBpEnabled;

    if (shouldEnableHeart) setIsHeartEnabled(true);
    if (shouldEnableBp) setIsBpEnabled(true);

    await Promise.all([
      shouldEnableHeart ? Promise.resolve() : heartQ.refetch(),
      shouldEnableBp ? Promise.resolve() : bpQ.refetch(),
      predQ.refetch(),
      graphQ.refetch(),
    ]);
  };

  const onRefreshHeart = () => {
    if (!isHeartEnabled) {
      setIsHeartEnabled(true);
      return;
    }
    void heartQ.refetch();
  };

  const onRefreshBp = () => {
    if (!isBpEnabled) {
      setIsBpEnabled(true);
      return;
    }
    void bpQ.refetch();
  };

  const renderLockedCard = (
    locked: boolean,
    buttonLabel: string,
    onUnlock: () => void,
    card: React.ReactNode
  ) => (
    <Box sx={{ position: "relative" }}>
      <Box
        sx={{
          filter: locked ? "blur(4px)" : "none",
          transition: "filter 200ms ease",
          pointerEvents: locked ? "none" : "auto",
        }}
      >
        {card}
      </Box>
      {locked ? (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            borderRadius: 3,
            backgroundColor: "rgba(255, 255, 255, 0.7)",
          }}
        >
          <Button variant="contained" onClick={onUnlock}>
            {buttonLabel}
          </Button>
        </Box>
      ) : null}
    </Box>
  );

  const isLoading = heartQ.isLoading || bpQ.isLoading || predQ.isLoading || graphQ.isLoading;
  const isError = heartQ.isError || bpQ.isError || predQ.isError || graphQ.isError;

  const firstError =
    (heartQ.error) || (bpQ.error) || (predQ.error) || (graphQ.error);

  if (isLoading) return <Loader />;

  if (!patientId) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="warning">
          Missing patient_id from storage. Ensure login response includes user_id and it is saved on login.
        </Alert>
      </Box>
    );
  }

  if (isError) return <ErrorState title="Analytics failed to load" message={String(firstError?.message ?? firstError ?? "")} />;

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Stack spacing={2.5}>
        <AnalyticsHeader
          patientId={patientId}
          device={device}
          date={date}
          setDate={setDate}
          onRefreshAll={onRefreshAll}
          refreshingAll={refreshingAll}
          onRefreshHeart={onRefreshHeart}
          onRefreshBp={onRefreshBp}
          onRefreshPredict={() => void predQ.refetch()}
          onRefreshGraph={() => void graphQ.refetch()}
        />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 3 }}>
            {renderLockedCard(
              !isHeartEnabled,
              "Run heart API",
              onRefreshHeart,
              <MetricCard
                title="Heart Rate"
                icon={<FavoriteRoundedIcon />}
                value={heartValue != null ? `${heartValue} bpm` : "—"}
                subtitle={heartQ.data?.db_status ?? ""}
                meta={heartQ.data?.timestamp ? `Updated: ${new Date(heartQ.data.timestamp).toLocaleString()}` : ""}
                statusChip={heartQ.data?.status}
                onRefresh={isHeartEnabled ? () => void heartQ.refetch() : undefined}
                refreshing={isHeartEnabled ? heartQ.isFetching : false}
              />
            )}
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            {renderLockedCard(
              !isBpEnabled,
              "Run BP API",
              onRefreshBp,
              <MetricCard
                title="Blood Pressure"
                icon={<BloodtypeRoundedIcon />}
                value={bpSys != null && bpDia != null ? `${bpSys}/${bpDia}` : "—"}
                subtitle={bpQ.data?.db_status ?? ""}
                meta={bpQ.data?.timestamp ? `Updated: ${new Date(bpQ.data.timestamp).toLocaleString()}` : ""}
                statusChip={bpQ.data?.status}
                onRefresh={isBpEnabled ? () => void bpQ.refetch() : undefined}
                refreshing={isBpEnabled ? bpQ.isFetching : false}
              />
            )}
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <MetricCard
              title="Risk Probability"
              icon={<InsightsRoundedIcon />}
              value={percent(riskProb)}
              subtitle={latestRisk?.Risk_Label ?? "—"}
              meta={latestRisk?.predicted_at ? `Predicted: ${new Date(latestRisk.predicted_at).toLocaleString()}` : ""}
              statusChip={latestRisk ? `Level: ${latestRisk.Risk_Level}` : undefined}
              onRefresh={() => void predQ.refetch()}
              refreshing={predQ.isFetching}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <MetricCard
              title="Measurements"
              icon={<TimelineRoundedIcon />}
              value={
                `${heartQ.data?.measurements_count ?? 0} HR • ${bpQ.data?.measurements_count ?? 0} BP`
              }
              subtitle={`Graph date: ${graphQ.data?.date ?? date}`}
              meta=""
              onRefresh={() => void graphQ.refetch()}
              refreshing={graphQ.isFetching}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <HeartRateChart graph={graphQ.data} />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <BloodPressureChart graph={graphQ.data} />
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <RiskTrendChart graph={graphQ.data} />
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <RiskDonut
              probability={latestRisk?.TenYearCHD_Prob ?? 0}
              label={latestRisk?.Risk_Label}
              updatedAt={latestRisk?.predicted_at}
            />
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );
};

export default PatientAnalyticsPage;
