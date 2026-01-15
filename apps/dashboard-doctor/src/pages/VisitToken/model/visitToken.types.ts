import type { VisitFormPayload, VisitJwtPayload as SharedVisitJwtPayload } from "@shared/visit/model/visitShared.types";

export type VisitSubmitPayload = VisitFormPayload;
export type VisitSubmitResponse = unknown;
export type VisitJwtPayload = SharedVisitJwtPayload;
