export type EMAIL_NOTIFICATION_METADATA = {
  from_email: string;
  from_name: string;
  reply_to_email: string;
  reply_to_name: string;
  to_name: string;
};

export type IN_APP_NOTIFICATION_METADATA = {
  webhook_url: string;
  webhook_secret: string;
  webhook_token: string;
};

export type NotificationMetadata = EMAIL_NOTIFICATION_METADATA | IN_APP_NOTIFICATION_METADATA;


export const NOTIFICATION_CHANNELS = {
  EMAIL: "email",
  IN_APP: "in_app",
} as const;

export type NotificationChannel =
  (typeof NOTIFICATION_CHANNELS)[keyof typeof NOTIFICATION_CHANNELS];

export const NOTIFICATION_STATUSES = {
  PENDING: 0,
  SENDING: 1,
  SENT: 2,
  FAILED: 3,
} as const;

export type NotificationStatus =
  (typeof NOTIFICATION_STATUSES)[keyof typeof NOTIFICATION_STATUSES];

export type Notification = {
  id: string;
  account_id: number;
  channel: NotificationChannel | number | string;
  recipient: string;
  subject: string;
  body: string;
  html_body: string;
  status: NotificationStatus | number | string;
  metadata: NotificationMetadata;
  error_message: string | null;
  job_id: string | null;
  batch_id: string | null;
  send_at: string;
  sent_at: string | null;
  created_at: string;
};

export type GetNotificationsResponse = {
  data: Notification[];
  message: string;
};

export type CreateNotificationPayload = {
  notification: {
    channel: NotificationChannel;
    recipient: string;
    subject: string;
    body: string;
    html_body?: string;
    send_at?: string;
    metadata?: NotificationMetadata;
  };
};

export type CreateNotificationResponse = {
  data: Notification;
  message: string;
};