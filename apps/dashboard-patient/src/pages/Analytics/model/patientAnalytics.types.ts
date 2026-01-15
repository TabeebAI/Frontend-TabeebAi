export type HeartWatchResponse = {
  status: string;
  device: string;
  mode: "hr";
  measurements_count: number;
  latest_data: { hr: number };
  timestamp: string;
  db_status?: string;
};

export type BpWatchResponse = {
  status: string;
  device: string;
  mode: "bp";
  measurements_count: number;
  latest_data: { systolic: number; diastolic: number };
  timestamp: string;
  db_status?: string;
};

export type PredictResponse = {
  patient_id: number;
  prediction: {
    TenYearCHD_Prob: number;
    Risk_Level: number;
    Risk_Label: string;
    predicted_at: string;
  };
};

export type GraphDataResponse = {
  date: string;
  heart_rate_series: Array<{
    time_heat_rate: string;
    heart_rate: number;
  }>;
  blood_pressure_series: Array<{
    time_blood_pressure: string;
    systolic: number;
    diastolic: number;
  }>;
  risk_series: Array<{
    time: string;
    probability: number;
    risk_level: number;
    risk_label: string;
  }>;
};
