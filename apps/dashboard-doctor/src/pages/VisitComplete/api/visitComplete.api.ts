import { baseApi } from "@repo/api-client";
import type { VisitCompletePayload, VisitCompleteResponse } from "../model/visitComplete.types";

function toApiBody(payload: VisitCompletePayload) {
  const body: Record<string, unknown> = {
    notes: payload.notes,
    recipes: payload.recipes,
    treatment_name: payload.treatment_name,
    is_permanent: String(payload.is_permanent),
    Test_Request: String(payload.Test_Request),
  };

  if (!payload.is_permanent) body.duration_days = payload.duration_days;

  if (payload.Test_Request) body.Type_of_Test = payload.Type_of_Test;

  return body;
}

export async function completeVisitByToken(token: string, payload: VisitCompletePayload) {
  const res = await baseApi.post<VisitCompleteResponse>(
    `/visit/complete/${token}/`,
    toApiBody(payload),
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data;
}
