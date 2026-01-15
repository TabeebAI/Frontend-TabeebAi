export type LaptechSession = {
  id: number;
  Type_of_Test: string;
  patient: {
    first_name: string;
    last_name: string;
  };
  doctor: {
    doctor_name: string;
  };
  Analysis_Explanation: string;
  uploaded?: string | null;
};

export type UpdateLaptechSessionPayload = {
  sessionId: number;
  Analysis_Explanation: string;
  file?: File | null;
};
