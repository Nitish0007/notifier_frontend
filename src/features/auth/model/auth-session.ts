import type { AuthAccount, AuthSession } from "@/features/auth/types";

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

function readString(record: UnknownRecord, key: string): string | undefined {
  const value = record[key];
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function buildAccount(raw: UnknownRecord): AuthAccount | null {
  const account = isRecord(raw.account) ? raw.account : null;
  const accountId = (account && readString(account, "account_id")) ?? readString(raw, "account_id");

  if (!accountId) {
    return null;
  }

  return {
    account_id: accountId,
    email: (account && readString(account, "email")) ?? readString(raw, "email") ?? "",
    first_name: (account && readString(account, "first_name")) ?? readString(raw, "first_name") ?? "",
    last_name: (account && readString(account, "last_name")) ?? readString(raw, "last_name") ?? "",
  };
}

export function normalizeAuthSession(raw: unknown): AuthSession | null {
  if (!isRecord(raw)) {
    return null;
  }

  const authToken = readString(raw, "auth_token");
  if (!authToken) {
    return null;
  }

  const account = buildAccount(raw);
  if (!account) {
    return null;
  }

  return {
    auth_token: authToken,
    account,
  };
}

export function getSessionAccountId(session: AuthSession | null | undefined): string | null {
  return session?.account?.account_id ?? null;
}
