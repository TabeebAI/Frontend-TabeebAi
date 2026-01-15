export interface RawNotification {
  id: number;
  patient: number;
  title: string;
  body: string;
  created_at: string;
  is_read: boolean;
  data?: {
    link?: string;
    [key: string]: unknown;
  } | null;
  session: number | null;
  visit: number | null;
}

export interface Notification {
  id: number;
  patientId: number;
  title: string;
  body: string;
  createdAt: string;
  isRead: boolean;
  link?: string;
  sessionId: number | null;
  visitId: number | null;
}
