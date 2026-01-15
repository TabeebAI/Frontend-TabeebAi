export type ChatSender = "user" | "ai";

export type ChatMessage = {
  id: string;
  from: ChatSender;
  text: string;
  createdAt: number;
};

export type QaEntry = {
  question: string;
  answer: string;
  video?: string;
};
