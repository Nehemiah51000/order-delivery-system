import { z } from "zod";

/**
 * Environment variables, checked once when the app starts.
 * If anything is missing or malformed, the app stops and names the problem,
 * instead of failing later on a payment or a database call.
 *
 * Only NEXT_PUBLIC_ variables reach the browser. Everything else is server-only.
 */
const serverSchema = z.object({
  SUPABASE_URL: z
    .string()
    .url(
      "SUPABASE_URL must be a full URL, for example https://xyz.supabase.co",
    ),
  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(1, "SUPABASE_SERVICE_ROLE_KEY is missing"),
  PAYSTACK_SECRET_KEY: z.string().min(1, "PAYSTACK_SECRET_KEY is missing"),
  PAYSTACK_WEBHOOK_SECRET: z
    .string()
    .min(1, "PAYSTACK_WEBHOOK_SECRET is missing"),
});

const publicSchema = z.object({
  NEXT_PUBLIC_APP_URL: z
    .string()
    .url(
      "NEXT_PUBLIC_APP_URL must be a full URL, for example https://example.com",
    ),
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .url("NEXT_PUBLIC_SUPABASE_URL must be a full URL"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(1, "NEXT_PUBLIC_SUPABASE_ANON_KEY is missing"),
});

const parsed = serverSchema.merge(publicSchema).safeParse(process.env);

if (!parsed.success) {
  const problems = parsed.error.issues
    .map((issue) => `  - ${issue.message}`)
    .join("\n");
  throw new Error(
    `Environment check failed. Fix these in .env.local:\n${problems}`,
  );
}

/** Validated environment values. Import this instead of reading process.env. */
export const env = parsed.data;
