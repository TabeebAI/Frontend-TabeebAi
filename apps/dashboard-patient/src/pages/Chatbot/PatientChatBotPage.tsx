import React from "react";
import { Box, Grid } from "@mui/material";

import ChatHeader from "./ui/ChatHeader";
import AvatarPanel from "./ui/AvatarPanel";
import ChatPanel from "./ui/ChatPanel";
import { useChatBot } from "./api/useChatBot";

const PatientChatBotPage: React.FC = () => {
  const {
    messages,
    input,
    setInput,
    isTyping,
    videoUrl,
    isVideoLoading,
    sendMessage,
    quickPrompts,
    selectPrompt,
  } = useChatBot({ typingSpeedMs: 22, videoDelayMs: 6000 });

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        display: "flex",
        flexDirection: "column",
        gap: 2.5,
        height: "100%",
        minHeight: 0,
      }}
    >
      <ChatHeader />

      <Grid container spacing={2.5} sx={{ flex: 1, minHeight: 0 }}>
        <Grid size={{ xs: 12, md: 4 }} sx={{ minHeight: 0 }}>
          <AvatarPanel videoUrl={videoUrl} isVideoLoading={isVideoLoading} />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }} sx={{ minHeight: 0 }}>
          <ChatPanel
            messages={messages}
            isTyping={isTyping}
            input={input}
            setInput={setInput}
            onSend={sendMessage}
            quickPrompts={quickPrompts}
            onSelectPrompt={selectPrompt}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default PatientChatBotPage;
