export const notificationTypes = ["smtp", "in_app"] as const;

export type NotificationType = (typeof notificationTypes)[number];

// ── config_data shapes per type ──────────────────────────────────────────────

export type SmtpConfigurationData = {
  from: string;
  host: string;
  port: number;
  username: string;
  password: string;
};

export type InAppConfigurationData = {
  web_app_url: string;
  web_app_token: string;
  web_app_secret: string;
};

export type ConfigurationData = SmtpConfigurationData | InAppConfigurationData;

// ── API response / entity ────────────────────────────────────────────────────

export type Configuration = {
  id: number;
  account_id: number;
  default_configuration: boolean;
  config_type: NotificationType;
  configuration_data: ConfigurationData;
  created_at: string;
  updated_at: string;
};

export type GetConfigurationsResponse = {
  data: Configuration[];
  message: string;
};

// ── Payloads sent to the API ─────────────────────────────────────────────────

export type CreateConfigurationPayload = {
  config_type: NotificationType;
  default_configuration: boolean;
  configuration_data: ConfigurationData;
};

export type UpdateConfigurationPayload = {
  config_type: NotificationType;
  default_configuration: boolean;
  configuration_data: ConfigurationData;
};

// ── Default empty config data per type ──────────────────────────────────────

export function defaultConfigData(type: NotificationType): ConfigurationData {
  if (type === "smtp") {
    return { from: "", host: "", port: 587, username: "", password: "" };
  }
  return { web_app_url: "", web_app_token: "", web_app_secret: "" };
}

// ── Type guard helpers ───────────────────────────────────────────────────────

export function isSmtpData(
  type: NotificationType,
  data: ConfigurationData,
): data is SmtpConfigurationData {
  return type === "smtp";
}

export function isInAppData(
  type: NotificationType,
  data: ConfigurationData,
): data is InAppConfigurationData {
  return type === "in_app";
}
