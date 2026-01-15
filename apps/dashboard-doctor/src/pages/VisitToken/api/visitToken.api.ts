import { baseApi } from "@repo/api-client";
import type { VisitSubmitPayload, VisitSubmitResponse } from "../model/visitToken.types";

function toApiBody(payload: VisitSubmitPayload) {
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

export async function submitVisitByToken(token: string, payload: VisitSubmitPayload) {
  const res = await baseApi.post<VisitSubmitResponse>(`/visit/token/${token}/`, toApiBody(payload), {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
}
