export const joinUrl = (base: string, path: string) => {
  const b = base.endsWith("/") ? base.slice(0, -1) : base;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${b}${p}`;
};

export const getFullName = (first?: string, last?: string) =>
  [first, last].filter(Boolean).join(" ").trim();

export const resolveUploadedUrl = (apiBaseUrl: string, uploaded?: string | null) => {
  if (!uploaded) return null;
  if (/^https?:\/\//i.test(uploaded)) return uploaded;
  return joinUrl(apiBaseUrl, uploaded);
};
