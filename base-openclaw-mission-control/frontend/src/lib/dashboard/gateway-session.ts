import type { SessionSummary } from "./types";

const DASH = "—";
const numberFormatter = new Intl.NumberFormat("en-US");
const SESSION_ID_KEYS = ["key", "id", "session_key", "sessionKey", "sessionId"];

const toRecord = (value: unknown): Record<string, unknown> | null => {
  if (!value || Array.isArray(value) || typeof value !== "object") return null;
  return value as Record<string, unknown>;
};

const readString = (record: Record<string, unknown> | null, keys: string[]): string | null => {
  if (!record) return null;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
};

const readNumber = (record: Record<string, unknown> | null, keys: string[]): number | null => {
  if (!record) return null;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string") {
      const cleaned = value.replace(/[^0-9.-]/g, "");
      const parsed = Number.parseFloat(cleaned);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return null;
};

const readTimestamp = (record: Record<string, unknown> | null, keys: string[]): string | null => {
  if (!record) return null;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
};

const compactNumber = (value: number): string => {
  if (!Number.isFinite(value)) return DASH;
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}m`;
  if (Math.abs(value) >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return numberFormatter.format(value);
};

const sessionIdentifiers = (record: Record<string, unknown> | null): string[] => {
  if (!record) return [];
  const ids = SESSION_ID_KEYS.map((key) => readString(record, [key])).filter(Boolean) as string[];
  return [...new Set(ids)];
};

const sharesSessionIdentity = (left: string[], right: string[]): boolean => left.some((value) => right.includes(value));

export function toSessionSummaries(sessions: unknown[] | null | undefined, mainSession: unknown, sourceLabel: string): SessionSummary[] {
  const sessionRecords = (sessions ?? []).map(toRecord).filter(Boolean) as Array<Record<string, unknown>>;
  const mainRecord = toRecord(mainSession);
  const mainIdentifiers = sessionIdentifiers(mainRecord);

  if (mainRecord && mainIdentifiers.length > 0) {
    const exists = sessionRecords.some((entry) => sharesSessionIdentity(sessionIdentifiers(entry), mainIdentifiers));
    if (!exists) sessionRecords.unshift(mainRecord);
  }

  const uniqueRecords: Record<string, unknown>[] = [];
  const seenIdentifiers = new Set<string>();

  for (const entry of sessionRecords) {
    const identifiers = sessionIdentifiers(entry);
    if (identifiers.length > 0 && identifiers.some((value) => seenIdentifiers.has(value))) continue;
    uniqueRecords.push(entry);
    identifiers.forEach((value) => seenIdentifiers.add(value));
  }

  return uniqueRecords.map((entry, index) => {
    const usageRecord = toRecord(entry.usage);
    const statsRecord = toRecord(entry.stats);
    const metricsRecord = toRecord(entry.metrics);
    const key = readString(entry, ["key", "session_key", "sessionKey", "id", "sessionId"]) ?? `session-${index}`;
    const label = readString(entry, ["label", "name", "title"]) ?? key;
    const channel = readString(entry, ["channel", "source", "kind", "chatType"]);
    const model = readString(entry, ["model", "model_name", "provider", "engine"]);
    const usedTokens = readNumber(usageRecord, ["used", "used_tokens", "tokens", "current", "token_count", "tokenCount", "totalTokens", "total_tokens"])
      ?? readNumber(statsRecord, ["used", "used_tokens", "tokens", "current", "token_count", "tokenCount", "totalTokens", "total_tokens"])
      ?? readNumber(metricsRecord, ["used", "used_tokens", "tokens", "current", "token_count", "tokenCount", "totalTokens", "total_tokens"]);
    const maxTokens = readNumber(usageRecord, ["max", "limit", "token_limit", "capacity", "max_tokens", "maxTokens", "context_window"])
      ?? readNumber(statsRecord, ["max", "limit", "token_limit", "capacity", "max_tokens", "maxTokens", "context_window"])
      ?? readNumber(metricsRecord, ["max", "limit", "token_limit", "capacity", "max_tokens", "maxTokens", "context_window"]);

    const usage = usedTokens !== null && maxTokens !== null
      ? `${compactNumber(usedTokens)}/${compactNumber(maxTokens)}`
      : usedTokens !== null
        ? `${compactNumber(usedTokens)} tokens`
        : DASH;

    return {
      key,
      title: label,
      subtitle: [sourceLabel, channel, model].filter(Boolean).join(" · ") || sourceLabel,
      usage,
      lastSeenAt: readTimestamp(entry, ["updated_at", "updatedAt", "last_seen_at", "lastSeen", "last_active_at", "created_at"]),
      isMain: mainIdentifiers.length > 0 && sharesSessionIdentity(sessionIdentifiers(entry), mainIdentifiers),
    };
  });
}
