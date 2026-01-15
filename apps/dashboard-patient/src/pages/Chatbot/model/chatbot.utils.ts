import type { QaEntry } from "./chatbot.types";

function normalizeText(v: string) {
  return (v ?? "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function findBestAnswer(userText: string, qa: QaEntry[]) {
  const q = normalizeText(userText);

  const hit = qa.find((x) => normalizeText(q).includes(normalizeText(x.question)));

  if (hit) return hit;

  return {
    answer: "أنا المسعف الذكي، لم أتعرف على سؤالك بدقة، يرجى توضيحه أكثر.",
    video: "",
  } satisfies Partial<QaEntry>;
}

export function uid(prefix = "m") {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}
