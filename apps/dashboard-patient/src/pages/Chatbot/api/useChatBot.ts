import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ChatMessage } from "../model/chatbot.types";
import { QA_DATA } from "../model/chatbot.data";
import { findBestAnswer, uid } from "../model/chatbot.utils";

type UseChatBotOptions = {
  typingSpeedMs?: number;
  videoDelayMs?: number;
};

export function useChatBot(options: UseChatBotOptions = {}) {
  const { typingSpeedMs = 22, videoDelayMs = 6000 } = options;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isVideoLoading, setIsVideoLoading] = useState(false);

  const typingTimer = useRef<number | null>(null);
  const videoTimer = useRef<number | null>(null);

  const quickPrompts = useMemo(() => QA_DATA.slice(0, 2).map((x) => x.question), []);

  const stopTimers = useCallback(() => {
    if (typingTimer.current) window.clearInterval(typingTimer.current);
    if (videoTimer.current) window.clearTimeout(videoTimer.current);
    typingTimer.current = null;
    videoTimer.current = null;
  }, []);

  useEffect(() => {
    return () => stopTimers();
  }, [stopTimers]);

  const reset = useCallback(() => {
    stopTimers();
    setMessages([]);
    setInput("");
    setIsTyping(false);
    setVideoUrl(null);
    setIsVideoLoading(false);
  }, [stopTimers]);

  const simulateTyping = useCallback(
    (fullText: string, onDone?: () => void) => {
      setIsTyping(true);
      let index = 0;

      typingTimer.current = window.setInterval(() => {
        index += 1;

        setMessages((prev) => {
          if (prev.length === 0) return prev;
          const last = prev[prev.length - 1];
          const others = prev.slice(0, -1);
          return [...others, { ...last, text: fullText.slice(0, index) }];
        });

        if (index >= fullText.length) {
          if (typingTimer.current) window.clearInterval(typingTimer.current);
          typingTimer.current = null;
          setIsTyping(false);
          onDone?.();
        }
      }, typingSpeedMs);
    },
    [typingSpeedMs]
  );

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isTyping) return;

      stopTimers();

      setMessages((prev) => [
        ...prev,
        { id: uid("u"), from: "user", text: trimmed, createdAt: Date.now() },
      ]);
      setInput("");

      setVideoUrl(null);
      setIsVideoLoading(false);

      const { answer, video } = findBestAnswer(trimmed, QA_DATA);

      window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: uid("a"), from: "ai", text: "", createdAt: Date.now() },
        ]);

        simulateTyping(answer, () => {
          if (video) {
            setIsVideoLoading(true);
            videoTimer.current = window.setTimeout(() => {
              setVideoUrl(video || null);
              setIsVideoLoading(false);
            }, videoDelayMs);
          }
        });
      }, 350);
    },
    [isTyping, simulateTyping, stopTimers, videoDelayMs]
  );

  const selectPrompt = useCallback(
    (q: string) => {
      setInput(q);
    },
    []
  );

  return {
    messages,
    input,
    setInput,
    isTyping,

    videoUrl,
    isVideoLoading,
    setVideoUrl,

    quickPrompts,

    sendMessage,
    reset,
    selectPrompt,
  };
}
