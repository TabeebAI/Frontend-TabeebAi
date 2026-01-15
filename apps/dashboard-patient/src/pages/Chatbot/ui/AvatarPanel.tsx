import React, { useMemo, useRef, useState } from "react";
import {
  Box,
  ButtonBase,
  Card,
  CardContent,
  CircularProgress,
  IconButton,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ReplayIcon from "@mui/icons-material/Replay";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";

type Props = {
  videoUrl: string | null;
  isVideoLoading: boolean;
};

const AvatarPanel: React.FC<Props> = ({ videoUrl, isVideoLoading }) => {
  const theme = useTheme();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const canPlay = Boolean(videoUrl) && !isVideoLoading;

  const gradientBg = useMemo(
    () =>
      `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.95)} 0%, ${alpha(
        theme.palette.secondary.main,
        0.9
      )} 100%)`,
    [theme]
  );

  const togglePlay = () => {
    if (!canPlay || !videoRef.current) return;

    if (videoRef.current.paused) {
      void videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 2.5,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        background: gradientBg,
        boxShadow: `0 18px 55px ${alpha(theme.palette.primary.main, 0.18)}`,
      }}
    >
      <CardContent sx={{ textAlign: "center", py: 2.5 }}>
        <Typography variant="h6" fontWeight={800} color="white">
          المساعد الافتراضي
        </Typography>
        <Typography variant="body2" sx={{ color: alpha("#fff", 0.8), mt: 0.5 }}>
          سيظهر المساعد هنا عند بدء المحادثة
        </Typography>
      </CardContent>

      <Box sx={{ px: 2.5, pb: 2.5, flex: 1, minHeight: 280 }}>
        <Box
          sx={{
            position: "relative",
            borderRadius: 2.5,
            overflow: "hidden",
            height: { xs: 320, md: 420 },
            bgcolor: alpha("#000", 0.14),
            border: `1px solid ${alpha("#fff", 0.16)}`,
          }}
        >
          {isVideoLoading ? (
            <Box
              sx={{
                height: "100%",
                display: "grid",
                placeItems: "center",
                gap: 1.5,
                alignContent: "center",
              }}
            >
              <CircularProgress size={48} sx={{ color: "#fff" }} />
              <Typography fontWeight={700} color="white">
                جاري إنشاء المساعد...
              </Typography>
            </Box>
          ) : videoUrl ? (
            <ButtonBase
              onClick={togglePlay}
              sx={{ width: "100%", height: "100%", display: "block" }}
            >
              <video
                ref={videoRef}
                src={videoUrl}
                autoPlay
                muted={isMuted}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />

              {/* top-right controls */}
              <Box sx={{ position: "absolute", top: 10, right: 10, zIndex: 2 }}>
                <IconButton
                  onClick={toggleMute}
                  sx={{
                    bgcolor: alpha("#000", 0.45),
                    color: "#fff",
                    "&:hover": { bgcolor: alpha("#000", 0.55) },
                  }}
                >
                  {isMuted ? <VolumeOffIcon /> : <VolumeUpIcon />}
                </IconButton>
              </Box>

              {!isPlaying && (
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: alpha("#000", 0.28),
                    backdropFilter: "blur(2px)",
                  }}
                >
                  <ReplayIcon sx={{ color: "#fff", fontSize: 64 }} />
                </Box>
              )}
            </ButtonBase>
          ) : (
            <Box
              sx={{
                height: "100%",
                display: "grid",
                placeItems: "center",
                alignContent: "center",
                gap: 1.2,
                px: 2,
                textAlign: "center",
              }}
            >
              <Box
                sx={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  bgcolor: alpha("#fff", 0.16),
                  border: `1px dashed ${alpha("#fff", 0.3)}`,
                }}
              >
                <SmartToyIcon sx={{ fontSize: 56, color: "#fff" }} />
              </Box>

              <Typography variant="h6" fontWeight={800} color="white">
                في انتظار المحادثة
              </Typography>

              <Typography variant="body2" sx={{ color: alpha("#fff", 0.78), maxWidth: 320 }}>
                ابدأ بطرح سؤال طبي، وسأعرض المساعد المرئي عند توفر إجابة مدعومة.
              </Typography>
            </Box>
          )}
        </Box>

        <Typography variant="body2" sx={{ mt: 1.5, textAlign: "center", color: alpha("#fff", 0.82) }}>
          انقر على المساعد للتشغيل/الإيقاف
        </Typography>
      </Box>
    </Card>
  );
};

export default AvatarPanel;
