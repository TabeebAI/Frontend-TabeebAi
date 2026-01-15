export type VisitFormPayload = {
  notes: string;
  recipes: string;
  treatment_name: string;
  is_permanent: boolean;
  duration_days?: number;
  Test_Request: boolean;
  Type_of_Test?: string;
};

export type VisitJwtPayload = {
  visit_id?: number;
  exp?: number;
};
