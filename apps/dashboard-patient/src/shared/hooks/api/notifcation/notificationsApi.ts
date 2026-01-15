import { baseApi } from "@repo/api-client";
import type {
  RawNotification,
  Notification,
} from "@shared/types/notification";

const NOTIFICATIONS_ENDPOINT = "/my-notifications/";

const mapNotification = (raw: RawNotification): Notification => ({
  id: raw.id,
  patientId: raw.patient,
  title: raw.title,
  body: raw.body,
  createdAt: raw.created_at,
  isRead: raw.is_read,
  link: raw.data?.link,
  sessionId: raw.session,
  visitId: raw.visit,
});

export async function getNotifications(): Promise<Notification[]> {
  const res = await baseApi.get<RawNotification[]>(NOTIFICATIONS_ENDPOINT);
  return res.data.map(mapNotification);
}
