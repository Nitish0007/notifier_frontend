import { baseApi } from "@/shared/api/base-api";

import type {
  Configuration,
  CreateConfigurationPayload,
  GetConfigurationsResponse,
  UpdateConfigurationPayload,
} from "@/features/configurations/types";

type AccountScopedArg = {
  accountId: string;
};

type CreateConfigurationArg = AccountScopedArg & {
  payload: CreateConfigurationPayload;
};

type UpdateConfigurationArg = AccountScopedArg & {
  configurationId: number;
  payload: UpdateConfigurationPayload;
};

type DeleteConfigurationArg = AccountScopedArg & {
  configurationId: number;
};

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getConfigurations: builder.query<Configuration[], AccountScopedArg>({
      query: ({ accountId }) => `/${accountId}/configurations.json`,
      transformResponse: (response: GetConfigurationsResponse) => response.data,
      providesTags: ["NotificationConfigurations"],
    }),

    createConfiguration: builder.mutation<Configuration, CreateConfigurationArg>({
      query: ({ accountId, payload }) => ({
        url: `/${accountId}/configurations.json`,
        method: "POST",
        body: { configuration: payload },
      }),
      invalidatesTags: ["NotificationConfigurations"],
    }),

    updateConfiguration: builder.mutation<Configuration, UpdateConfigurationArg>({
      query: ({ accountId, configurationId, payload }) => ({
        url: `/${accountId}/configurations/${configurationId}.json`,
        method: "PUT",
        body: { configuration: payload },
      }),
      invalidatesTags: ["NotificationConfigurations"],
    }),

    deleteConfiguration: builder.mutation<void, DeleteConfigurationArg>({
      query: ({ accountId, configurationId }) => ({
        url: `/${accountId}/configurations/${configurationId}.json`,
        method: "DELETE",
      }),
      invalidatesTags: ["NotificationConfigurations"],
    }),
  }),
});

export const {
  useGetConfigurationsQuery,
  useCreateConfigurationMutation,
  useUpdateConfigurationMutation,
  useDeleteConfigurationMutation,
} = settingsApi;
