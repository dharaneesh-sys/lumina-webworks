import { createHash } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { Submission } from "./validate";

export interface StoredSubmission extends Submission {
  ipHash: string;
  userAgent: string | null;
  source: string | null;
}

export function hashIp(ip: string): string {
  return createHash("sha256")
    .update(`${ip}:${process.env.IP_SALT ?? "lumina-dev-salt"}`)
    .digest("hex");
}

/**
 * Writes to Postgres when DATABASE_URL is set (schema in db/schema.sql), and
 * falls back to data/submissions.jsonl so the form never silently loses a lead.
 */
export async function saveSubmission(input: StoredSubmission): Promise<void> {
  const createdAt = new Date().toISOString();

  if (process.env.DATABASE_URL) {
    try {
      const { Pool } = await import("pg");
      const pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        max: 2,
      });

      try {
        await pool.query(
          `insert into submissions
             (name, email, company, need, budget, timeline, message, source, ip_hash, user_agent)
           values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
          [
            input.name,
            input.email,
            input.company || null,
            input.need,
            input.budget,
            input.timeline,
            input.message || null,
            input.source,
            input.ipHash,
            input.userAgent,
          ],
        );
      } finally {
        await pool.end();
      }

      return;
    } catch (error) {
      console.error(
        "[store] Postgres insert failed — writing to data/submissions.jsonl instead",
        error,
      );
    }
  }

  const directory = path.join(process.cwd(), "data");
  await mkdir(directory, { recursive: true });
  await appendFile(
    path.join(directory, "submissions.jsonl"),
    `${JSON.stringify({ ...input, createdAt })}\n`,
    "utf8",
  );
}
