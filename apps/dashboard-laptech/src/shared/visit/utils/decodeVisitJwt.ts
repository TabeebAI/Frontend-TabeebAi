import type { VisitJwtPayload } from "../model/visitShared.types";

export function decodeVisitJwt(token: string): VisitJwtPayload | null {
  try {
    const part = token.split(".")[1];
    if (!part) return null;

    const b64 = part.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      atob(b64)
        .split("")
        .map((c) => `%${c.charCodeAt(0).toString(16).padStart(2, "0")}`)
        .join("")
    );

    return JSON.parse(json);
  } catch {
    return null;
  }
}
