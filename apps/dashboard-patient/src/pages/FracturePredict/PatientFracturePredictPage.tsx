import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import CloudUploadRoundedIcon from "@mui/icons-material/CloudUploadRounded";
import HealingRoundedIcon from "@mui/icons-material/HealingRounded";
import ImageRoundedIcon from "@mui/icons-material/ImageRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import { extractErrorMessage } from "@shared/hooks/api";
import { usePredictMuraMutation } from "./api/usePredictMura";

const PatientFracturePredictPage: React.FC = () => {
  const predictMutation = usePredictMuraMutation();
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const previews = useMemo(
    () => files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [files]
  );

  useEffect(() => {
    return () => {
      previews.forEach((preview) => URL.revokeObjectURL(preview.url));
    };
  }, [previews]);

  const handleSelectFiles = (incoming: FileList | File[]) => {
    const next = Array.from(incoming).filter((file) => file.type.startsWith("image/"));
    setFiles(next);
    predictMutation.reset();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files.length > 0) {
      handleSelectFiles(event.dataTransfer.files);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
    predictMutation.reset();
  };

  const clearFiles = () => {
    setFiles([]);
    predictMutation.reset();
  };

  const result = predictMutation.data;
  const probability = result?.fracture_probability ?? 0;
  const probabilityPercent = Math.round(probability * 100);
  const isFracture = result?.prediction?.toLowerCase().includes("fracture");
  const confidenceLabel =
    probabilityPercent >= 75
      ? "High confidence"
      : probabilityPercent >= 50
        ? "Moderate confidence"
        : "Low confidence";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-emerald-50/30 p-4 md:p-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 p-6 text-white shadow-xl">
        <div className="absolute -left-10 -top-20 h-48 w-48 rounded-full bg-emerald-400/30 blur-3xl animate-blob" />
        <div className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-sky-400/25 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute right-24 top-10 h-24 w-24 rounded-full bg-cyan-300/20 blur-2xl animate-blob animation-delay-4000" />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.4em] text-emerald-200">
              AI imaging
            </p>
            <h1 className="text-3xl font-semibold md:text-4xl">
              Fracture Predictor
            </h1>
            <p className="max-w-2xl text-sm text-emerald-100">
              Upload X-ray images and receive an instant fracture probability
              powered by the MURA model.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
              <p className="text-xs uppercase text-emerald-200">Model</p>
              <p className="text-sm font-semibold">MURA v2</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
              <p className="text-xs uppercase text-emerald-200">Input</p>
              <p className="text-sm font-semibold">X-ray images</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-3xl border border-slate-200 bg-white/95 shadow-sm">
          <CardHeader
            title={
              <div className="flex items-center gap-2">
                <CloudUploadRoundedIcon className="text-emerald-600" />
                <Typography variant="h6" fontWeight={700}>
                  Upload X-rays
                </Typography>
              </div>
            }
            subheader="Add one or more images to analyze."
            className="border-b border-slate-100"
          />
          <CardContent className="space-y-5">
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative rounded-3xl border-2 border-dashed p-6 transition ${
                isDragging
                  ? "border-emerald-400 bg-emerald-50/70"
                  : "border-slate-200 bg-slate-50/50"
              }`}
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <ImageRoundedIcon className="text-emerald-500" fontSize="large" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Drop your images here
                  </p>
                  <p className="text-xs text-slate-500">
                    PNG or JPG files. Multiple images are supported.
                  </p>
                </div>
                <Button
                  component="label"
                  variant="contained"
                  startIcon={<CloudUploadRoundedIcon />}
                  sx={{ borderRadius: 999, textTransform: "none" }}
                >
                  Choose files
                  <input
                    hidden
                    multiple
                    accept="image/*"
                    type="file"
                    onChange={(event) => {
                      if (event.target.files) {
                        handleSelectFiles(event.target.files);
                        event.target.value = "";
                      }
                    }}
                  />
                </Button>
              </div>
            </div>

            {files.length > 0 ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <AutoAwesomeRoundedIcon fontSize="small" />
                    {files.length} file{files.length > 1 ? "s" : ""} ready
                  </div>
                  <Button
                    variant="text"
                    color="inherit"
                    onClick={clearFiles}
                    sx={{ textTransform: "none", fontWeight: 600 }}
                  >
                    Clear all
                  </Button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {previews.map((preview, index) => (
                    <div
                      key={`${preview.file.name}-${index}`}
                      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                    >
                      <img
                        src={preview.url}
                        alt={preview.file.name}
                        className="h-40 w-full object-cover transition group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-slate-900/70 px-3 py-2 text-xs text-white">
                        <span className="truncate">{preview.file.name}</span>
                        <IconButton
                          size="small"
                          onClick={() => removeFile(index)}
                          sx={{ color: "white" }}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-5 text-center text-sm text-slate-500">
                No images selected yet.
              </div>
            )}

            <Divider />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500">
                Your images stay private and are only used for prediction.
              </div>
              <Button
                variant="contained"
                color="primary"
                disabled={files.length === 0 || predictMutation.isPending}
                onClick={() => predictMutation.mutate(files)}
                startIcon={<HealingRoundedIcon />}
                sx={{
                  borderRadius: 999,
                  px: 3,
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                {predictMutation.isPending ? "Analyzing..." : "Analyze images"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-slate-200 bg-white/95 shadow-sm">
          <CardHeader
            title={
              <div className="flex items-center gap-2">
                <HealingRoundedIcon className="text-emerald-600" />
                <Typography variant="h6" fontWeight={700}>
                  Prediction result
                </Typography>
              </div>
            }
            subheader="AI-generated estimate based on your images."
            className="border-b border-slate-100"
          />
          <CardContent className="space-y-4">
            {predictMutation.isPending && (
              <div className="space-y-2">
                <LinearProgress
                  sx={{
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "rgba(15, 118, 110, 0.12)",
                    "& .MuiLinearProgress-bar": {
                      borderRadius: 999,
                      background:
                        "linear-gradient(90deg, rgba(16,185,129,1) 0%, rgba(14,165,233,1) 100%)",
                    },
                  }}
                />
                <Typography variant="caption" color="text.secondary">
                  Running the model on your images...
                </Typography>
              </div>
            )}

            {predictMutation.isError && (
              <Alert severity="error">
                {extractErrorMessage(predictMutation.error)}
              </Alert>
            )}

            {!result && !predictMutation.isPending && !predictMutation.isError && (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                Upload X-rays to see the fracture probability.
              </div>
            )}

            {result && (
              <Stack spacing={3} alignItems="center">
                <Box sx={{ position: "relative", display: "inline-flex" }}>
                  <CircularProgress
                    variant="determinate"
                    value={probabilityPercent}
                    size={150}
                    thickness={4.5}
                    sx={{
                      color: isFracture ? "#f43f5e" : "#10b981",
                      backgroundColor: "transparent",
                    }}
                  />
                  <Box
                    sx={{
                      top: 0,
                      left: 0,
                      bottom: 0,
                      right: 0,
                      position: "absolute",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "column",
                      gap: 0.5,
                    }}
                  >
                    <Typography variant="h4" fontWeight={700}>
                      {probabilityPercent}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Fracture probability
                    </Typography>
                  </Box>
                </Box>

                <Chip
                  label={result.prediction}
                  sx={{
                    fontWeight: 700,
                    borderRadius: 999,
                    px: 1.5,
                    bgcolor: isFracture ? "#ffe4e6" : "#dcfce7",
                    color: isFracture ? "#be123c" : "#047857",
                  }}
                />

                <div className="w-full space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Confidence</span>
                    <span>{confidenceLabel}</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={probabilityPercent}
                    sx={{
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: "rgba(15, 118, 110, 0.1)",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: 999,
                        background:
                          "linear-gradient(90deg, rgba(16,185,129,1) 0%, rgba(14,165,233,1) 100%)",
                      },
                    }}
                  />
                </div>

                <div className="grid w-full gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 text-center">
                    <p className="text-xs text-slate-500">Prediction</p>
                    <p className="text-sm font-semibold text-slate-800">
                      {result.prediction}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 text-center">
                    <p className="text-xs text-slate-500">Probability</p>
                    <p className="text-sm font-semibold text-slate-800">
                      {probabilityPercent}%
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 text-center">
                    <p className="text-xs text-slate-500">Images</p>
                    <p className="text-sm font-semibold text-slate-800">
                      {files.length}
                    </p>
                  </div>
                </div>
              </Stack>
            )}

            <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-xs text-slate-500">
              Predictions are probabilistic and should be reviewed by a medical
              professional before any clinical decisions.
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
};

export default PatientFracturePredictPage;
