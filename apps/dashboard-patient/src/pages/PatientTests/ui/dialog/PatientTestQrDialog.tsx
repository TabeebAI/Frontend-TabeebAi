import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  Box,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import QrCode2Icon from "@mui/icons-material/QrCode2";

import Loader from "@components/ui/Loader";
import { usePatientTestQrQuery } from "../../api/usePatientTestQr";

type PatientTestQrDialogProps = {
  open: boolean;
  onClose: () => void;
  visitId: number | null;
  testName?: string;
  doctorName?: string;
};

const PatientTestQrDialog: React.FC<PatientTestQrDialogProps> = ({
  open,
  onClose,
  visitId,
  testName,
  doctorName,
}) => {
  const { data: blob, isLoading, isError, isFetching } = usePatientTestQrQuery(
    visitId ?? null,
    open
  );

  const [qrUrl, setQrUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    setQrUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [blob]);

  const handleDownload = () => {
    if (!qrUrl) return;
    const link = document.createElement("a");
    link.href = qrUrl;
    link.download = "visit-qr-code.png";
    link.click();
  };

  const loading = isLoading || isFetching;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: 8,
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 3,
          pt: 2.5,
          pb: 2,
          background:
            "linear-gradient(135deg, rgba(8,145,178,0.16), rgba(59,130,246,0.18))",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(135deg, #06b6d4, #0284c7)",
              color: "common.white",
            }}
          >
            <QrCode2Icon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="subtitle1" fontWeight={600} noWrap>
              Visit QR for test
            </Typography>
            {(testName || doctorName) && (
              <Typography
                variant="caption"
                sx={{ color: "text.secondary" }}
                noWrap
              >
                {testName && `“${testName}”`}
                {testName && doctorName && " · "}
                {doctorName && `Dr. ${doctorName}`}
              </Typography>
            )}
          </Box>
        </Box>

        <IconButton
          size="small"
          onClick={onClose}
          sx={{
            bgcolor: "rgba(15,23,42,0.04)",
            "&:hover": { bgcolor: "rgba(15,23,42,0.08)" },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Content */}
      <DialogContent
        sx={{
          pt: 3,
          pb: 3,
          px: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          background:
            "radial-gradient(circle at top, rgba(56,189,248,0.08), transparent 55%)",
        }}
      >
        {loading ? (
          <Box className="flex h-52 w-full items-center justify-center">
            <Loader />
          </Box>
        ) : isError ? (
          <Box className="flex h-40 w-full flex-col items-center justify-center text-center">
            <Typography variant="body2" color="error" gutterBottom>
              Unable to load QR code.
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Please try again in a moment.
            </Typography>
          </Box>
        ) : qrUrl ? (
          <>
            <Box
              sx={{
                borderRadius: 3,
                border: "1px dashed",
                borderColor: "divider",
                bgcolor: "background.paper",
                p: 1.5,
                boxShadow:
                  "0 18px 45px rgba(15,23,42,0.12), 0 0 0 1px rgba(148,163,184,0.25)",
              }}
            >
              <Box
                sx={{
                  width: 224,
                  height: 224,
                  borderRadius: 2,
                  bgcolor: "#f8fafc",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 1.5,
                }}
              >
                <img
                  src={qrUrl}
                  alt="Visit QR code"
                  className="h-full w-full object-contain"
                />
              </Box>
            </Box>

            <Typography
              variant="body2"
              align="center"
              sx={{ color: "text.secondary", maxWidth: 320 }}
            >
              Show this QR code at the clinic so staff can securely open your
              visit and related test details.
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                mt: 1,
                width: "100%",
                justifyContent: "center",
              }}
            >
              <Button
                variant="outlined"
                size="small"
                onClick={handleDownload}
                disabled={!qrUrl}
                sx={{
                  borderRadius: 999,
                  textTransform: "none",
                  px: 2.5,
                }}
              >
                Download
              </Button>
              <Button
                variant="contained"
                size="small"
                onClick={onClose}
                sx={{
                  borderRadius: 999,
                  textTransform: "none",
                  px: 2.5,
                  background:
                    "linear-gradient(135deg, #06b6d4, #0284c7)",
                }}
              >
                Close
              </Button>
            </Box>
          </>
        ) : (
          <Box className="flex h-40 w-full flex-col items-center justify-center text-center">
            <Typography variant="body2" color="text.secondary">
              QR code not available for this visit.
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PatientTestQrDialog;
