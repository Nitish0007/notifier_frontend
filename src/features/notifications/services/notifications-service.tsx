import { baseApi } from "@/shared/api/base-api";
import type {
  Notification,
  GetNotificationsResponse,
  CreateNotificationPayload,
  CreateNotificationResponse,
} from "@/shared/types/notification";

type AccountScopedArg = {
  accountId: string;
};

type CreateNotificationArg = AccountScopedArg & {
  payload: CreateNotificationPayload;
};

export const notificationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<Notification[], AccountScopedArg>({
      query: ({ accountId }) => `/${accountId}/notifications.json`,
      transformResponse: (response: GetNotificationsResponse) => response.data,
      providesTags: ["Notifications"],
    }),
    createNotification: builder.mutation<Notification, CreateNotificationArg>({
      query: ({ accountId, payload }) => ({
        url: `/${accountId}/notifications.json`,
        method: "POST",
        body: payload,
      }),
      transformResponse: (response: CreateNotificationResponse) => response.data,
      invalidatesTags: ["Notifications"],
    }),
  }),
});

export const { useGetNotificationsQuery, useCreateNotificationMutation } = notificationsApi;