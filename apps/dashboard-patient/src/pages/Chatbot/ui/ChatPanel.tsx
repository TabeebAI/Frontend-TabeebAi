import React, { useEffect, useMemo, useRef } from "react";
import {
  Box,
  Chip,
  Divider,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
  Avatar,
  CircularProgress,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PersonIcon from "@mui/icons-material/Person";

import type { ChatMessage } from "../model/chatbot.types";

type Props = {
  messages: ChatMessage[];
  isTyping: boolean;
  input: string;
  setInput: (v: string) => void;
  onSend: (text: string) => void;
  quickPrompts: string[];
  onSelectPrompt: (q: string) => void;
};

const ChatPanel: React.FC<Props> = ({
  messages,
  isTyping,
  input,
  setInput,
  onSend,
  quickPrompts,
  onSelectPrompt,
}) => {
  const theme = useTheme();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const hasMessages = messages.length > 0;

  const bubbleUserBg = useMemo(
    () =>
      `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.95)} 0%, ${alpha(
        theme.palette.secondary.main,
        0.85
      )} 100%)`,
    [theme]
  );

  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 2.5,
        overflow: "hidden",
        border: "1px solid",
        borderColor: "divider",
        background: theme.palette.background.paper,
      }}
    >
      {/* Messages */}
      <Box
        ref={scrollRef}
        sx={{
          height: "calc(100% - 86px)",
          overflowY: "auto",
          px: { xs: 2, md: 3 },
          py: { xs: 2, md: 2.5 },
          bgcolor: alpha(theme.palette.background.default, 0.55),
          "&::-webkit-scrollbar": { width: 6 },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: alpha(theme.palette.primary.main, 0.5),
            borderRadius: 10,
          },
        }}
      >
        {!hasMessages ? (
          <Box
            sx={{
              height: "100%",
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              px: 2,
            }}
          >
            <Box sx={{ maxWidth: 640 }}>
              <Box
                sx={{
                  width: 92,
                  height: 92,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  bgcolor: alpha(theme.palette.primary.main, 0.14),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <SmartToyIcon sx={{ fontSize: 46, color: theme.palette.primary.main }} />
              </Box>

              <Typography variant="h5" fontWeight={900}>
                مرحبًا! أنا المسعف الذكي
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1.2 }}>
                ابدأ المحادثة بطرح سؤال حول حالتك الصحية وسأقدم لك معلومات أولية ومساعدة قدر الإمكان.
              </Typography>

              <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" sx={{ mt: 2 }}>
                {quickPrompts.map((q) => (
                  <Chip
                    key={q}
                    label={q}
                    onClick={() => onSelectPrompt(q)}
                    sx={{
                      my: 0.5,
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                      border: `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
                      fontWeight: 700,
                    }}
                  />
                ))}
              </Stack>
            </Box>
          </Box>
        ) : (
          <Stack spacing={2}>
            {messages.map((msg) => {
              const isUser = msg.from === "user";

              return (
                <Stack
                  key={msg.id}
                  direction="row"
                  spacing={1.5}
                  justifyContent={isUser ? "flex-end" : "flex-start"}
                  alignItems="flex-end"
                >
                  {!isUser && (
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        bgcolor: alpha(theme.palette.primary.main, 0.14),
                        color: theme.palette.primary.main,
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.22)}`,
                      }}
                    >
                      <SmartToyIcon fontSize="small" />
                    </Avatar>
                  )}

                  <Box
                    sx={{
                      maxWidth: { xs: "92%", sm: "78%" },
                      px: 2.2,
                      py: 1.6,
                      borderRadius: 3,
                      color: isUser ? "#fff" : theme.palette.text.primary,
                      background: isUser ? bubbleUserBg : theme.palette.background.paper,
                      border: isUser ? "none" : `1px solid ${alpha(theme.palette.divider, 0.9)}`,
                      boxShadow: isUser
                        ? `0 10px 24px ${alpha(theme.palette.primary.main, 0.18)}`
                        : `0 8px 18px ${alpha("#000", 0.06)}`,
                      whiteSpace: "pre-line",
                      position: "relative",
                      overflow: "hidden",
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background: isUser
                          ? `linear-gradient(90deg, ${alpha("#fff", 0.25)} 0%, ${alpha("#fff", 0.65)} 100%)`
                          : `linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.35)} 0%, ${alpha(
                              theme.palette.secondary.main,
                              0.3
                            )} 100%)`,
                      },
                    }}
                  >
                    <Typography variant="body1" sx={{ lineHeight: 1.75 }}>
                      {msg.text}
                    </Typography>
                  </Box>

                  {isUser && (
                    <Avatar
                      sx={{
                        width: 36,
                        height: 36,
                        bgcolor: alpha(theme.palette.secondary.main, 0.18),
                        color: theme.palette.secondary.dark,
                        border: `1px solid ${alpha(theme.palette.secondary.main, 0.22)}`,
                      }}
                    >
                      <PersonIcon fontSize="small" />
                    </Avatar>
                  )}
                </Stack>
              );
            })}

            {isTyping && (
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Avatar
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: alpha(theme.palette.primary.main, 0.14),
                    color: theme.palette.primary.main,
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.22)}`,
                  }}
                >
                  <SmartToyIcon fontSize="small" />
                </Avatar>

                <Box
                  sx={{
                    px: 2.2,
                    py: 1.3,
                    borderRadius: 3,
                    bgcolor: theme.palette.background.paper,
                    border: `1px solid ${alpha(theme.palette.divider, 0.9)}`,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <CircularProgress size={16} />
                  <Typography variant="body2" color="text.secondary" fontWeight={700}>
                    جاري الكتابة...
                  </Typography>
                </Box>
              </Stack>
            )}
          </Stack>
        )}
      </Box>

      <Divider />

      {/* Composer */}
      <Box sx={{ px: 2, py: 1.5 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <TextField
            fullWidth
            placeholder="اكتب سؤالك هنا…"
            variant="outlined"
            value={input}
            disabled={isTyping}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend(input);
              }
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                bgcolor: alpha(theme.palette.background.default, 0.65),
                "& fieldset": { borderColor: alpha(theme.palette.divider, 0.9) },
                "&:hover fieldset": { borderColor: alpha(theme.palette.primary.main, 0.35) },
                "&.Mui-focused fieldset": { borderColor: theme.palette.primary.main, borderWidth: 1 },
              },
            }}
          />

          <IconButton
            onClick={() => onSend(input)}
            disabled={!input.trim() || isTyping}
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              bgcolor: theme.palette.primary.main,
              color: "#fff",
              boxShadow: `0 10px 22px ${alpha(theme.palette.primary.main, 0.25)}`,
              "&:hover": { bgcolor: theme.palette.primary.dark },
              "&.Mui-disabled": { bgcolor: alpha(theme.palette.action.disabledBackground, 0.8) },
            }}
          >
            <SendIcon />
          </IconButton>
        </Stack>
      </Box>
    </Paper>
  );
};

export default ChatPanel;
