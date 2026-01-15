import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Container } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

export default function NotFound() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <Box
      sx={(theme) => ({
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
        // Own background, not theme primary
        background:
          theme.palette.mode === "light"
            ? "radial-gradient(circle at top, #e0f7fa 0, #f9fafb 40%, #e5e7eb 100%)"
            : "radial-gradient(circle at top, #020617 0, #020617 45%, #000 100%)",
      })}
    >
      <Container maxWidth="sm">
        <Box
          sx={(theme) => ({
            textAlign: "center",
            p: { xs: 3, md: 4 },
            borderRadius: 4,
            bgcolor:
              theme.palette.mode === "light"
                ? "rgba(255,255,255,0.96)"
                : "rgba(15,23,42,0.96)",
            boxShadow: "0 20px 45px rgba(15,23,42,0.25)",
            border: `1px solid ${theme.palette.divider}`,
            backdropFilter: "blur(10px)",
            animation: "fadeIn 0.7s ease-out",
            "@keyframes fadeIn": {
              "0%": { opacity: 0, transform: "translateY(16px) scale(0.98)" },
              "100%": { opacity: 1, transform: "translateY(0) scale(1)" },
            },
          })}
        >
          {/* Icon circle */}
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              mx: "auto",
              mb: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(239,68,68,0.08)",
            }}
          >
            <ErrorOutlineIcon sx={{ fontSize: 40, color: "error.main" }} />
          </Box>

          {/* 404 number with gradient text */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "3.75rem", md: "4.5rem" },
              fontWeight: 800,
              letterSpacing: "0.25em",
              mb: 1,
              textTransform: "uppercase",
              background:
                "linear-gradient(135deg, #0ea5e9 0%, #22c55e 40%, #f97316 90%)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            404
          </Typography>

          <Typography
            variant="subtitle2"
            sx={{
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "text.secondary",
              mb: 2,
            }}
          >
            Page not found
          </Typography>

          {/* Message */}
          <Typography
            variant="body1"
            sx={{
              mb: 3,
              color: "text.secondary",
              maxWidth: 420,
              mx: "auto",
              lineHeight: 1.7,
            }}
          >
            The page you’re looking for doesn’t exist in{" "}
            <strong>Tabeeb AI System</strong> anymore, or the link is broken.
            You can go back or return to the main dashboard safely.
          </Typography>

          {/* Action buttons */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
              mb: 2,
            }}
          >
            <Button
              variant="contained"
              startIcon={<HomeIcon />}
              onClick={handleGoHome}
              sx={{
                px: 4,
                py: 1.2,
                borderRadius: 999,
                fontWeight: 600,
                textTransform: "none",
                boxShadow: "0 10px 25px rgba(37,99,235,0.25)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": {
                  boxShadow: "0 14px 32px rgba(37,99,235,0.35)",
                  transform: "translateY(-2px)",
                  color: "white"
                },
              }}
            >
              Go to Home
            </Button>

            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={handleGoBack}
              sx={{
                px: 4,
                py: 1.2,
                borderColor: "black",
                color: "black",
                borderRadius: 999,
                fontWeight: 600,
                textTransform: "none",
                borderWidth: 2,
                transition: "transform 0.2s ease, border-color 0.2s ease",
                "&:hover": {
                  borderWidth: 2,
                  transform: "translateY(-2px)",
                  borderColor: "primary.main",
                },
              }}
            >
              Go Back
            </Button>
          </Box>

          {/* Small helper text */}
          <Typography
            variant="caption"
            sx={{ color: "text.disabled", display: "block", mt: 1 }}
          >
            Error code: 404 · Route not registered in Tabeeb AI System
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
