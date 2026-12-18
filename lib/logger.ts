/**
 * Structured logger. Every line is one JSON object with a level, an event
 * name, a trace ID and non-sensitive fields. Personal data and secrets never
 * go in here. Callers pass only the fields that are safe to keep.
 */

type LogLevel = "debug" | "info" | "warn" | "error";

/** Fields that are safe to log. Anything personal or secret must be left out. */
type LogFields = Record<string, string | number | boolean | null>;

/**
 * Writes one structured log line.
 * @param level How serious the event is.
 * @param event A short, stable name for what happened, such as `order.created`.
 * @param traceId The trace ID of the user action, so every line for it can be found.
 * @param fields Non-sensitive context. Never pass phone numbers, messages or receipts.
 */
function write(
  level: LogLevel,
  event: string,
  traceId: string,
  fields: LogFields = {},
): void {
  const line = JSON.stringify({
    level,
    event,
    traceId,
    time: new Date().toISOString(),
    ...fields,
  });

  // The logger is the only place allowed to write to the console.
  // eslint-disable-next-line no-console
  console.log(line);
}

/** Logger used across the app. Import this instead of calling console directly. */
export const logger = {
  debug: (event: string, traceId: string, fields?: LogFields) =>
    write("debug", event, traceId, fields),
  info: (event: string, traceId: string, fields?: LogFields) =>
    write("info", event, traceId, fields),
  warn: (event: string, traceId: string, fields?: LogFields) =>
    write("warn", event, traceId, fields),
  error: (event: string, traceId: string, fields?: LogFields) =>
    write("error", event, traceId, fields),
};
