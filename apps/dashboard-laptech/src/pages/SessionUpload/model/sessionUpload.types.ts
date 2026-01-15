export type SessionJwtPayload = {
  session_id?: number;
  exp?: number;
};

export type SessionUploadPayload = {
  file: File;
  Analysis_Explanation: string;
};

export type SessionUploadResponse = unknown;
