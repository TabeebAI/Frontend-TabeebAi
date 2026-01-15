export type ApiError = {
  response?: {
    data?: unknown;
  };
  message?: string;
};

export type ErrorData = {
  detail?: unknown;
  non_field_errors?: unknown;
  message?: unknown;
  error?: unknown;
};

export const isErrorData = (value: unknown): value is ErrorData =>
  typeof value === "object" && value !== null;

export function extractErrorMessage(
  error: ApiError | unknown,
  fallback: string = "Something went wrong. Please try again."
): string {
  if (!error || typeof error !== "object") return fallback;

  const apiError = error as ApiError;

  if (apiError.message) return apiError.message;

  const data = apiError.response?.data;
  if (!data) return fallback;

  if (typeof data === "string") return data;

  const structured = isErrorData(data) ? data : null;

  if (structured?.detail) return String(structured.detail);
  if (structured && Array.isArray(structured.non_field_errors)) {
    return structured.non_field_errors.join(" ");
  }
  if (structured?.error) return String(structured.error);
  if (structured?.message) return String(structured.message);

  return fallback;
}
