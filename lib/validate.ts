export const NEED_OPTIONS = [
  "Launch site",
  "Storefront",
  "Product build",
  "Not sure yet",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹45,000",
  "₹45,000–1,25,000",
  "₹1,25,000–3,50,000",
  "₹3,50,000+",
  "Not sure",
] as const;

export const TIMELINE_OPTIONS = [
  "Under a month",
  "1–3 months",
  "3 months+",
  "Exploring",
] as const;

export interface Submission {
  name: string;
  email: string;
  company: string;
  need: string;
  budget: string;
  timeline: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; value: Submission }
  | { ok: false; errors: Record<string, string> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asRecord(input: unknown): Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input)
    ? (input as Record<string, unknown>)
    : {};
}

function text(raw: Record<string, unknown>, key: string): string {
  const value = raw[key];
  return typeof value === "string" ? value.trim() : "";
}

function oneOf(value: string, options: readonly string[]): boolean {
  return options.includes(value);
}

export function validate(input: unknown): ValidationResult {
  const raw = asRecord(input);
  const errors: Record<string, string> = {};

  const name = text(raw, "name");
  const email = text(raw, "email");
  const company = text(raw, "company");
  const need = text(raw, "need");
  const budget = text(raw, "budget");
  const timeline = text(raw, "timeline");
  const message = text(raw, "message");

  if (name.length === 0) {
    errors.name = "We need a name to reply to.";
  } else if (name.length > 80) {
    errors.name = "That name is longer than we can store — 80 characters at most.";
  }

  if (!EMAIL.test(email)) {
    errors.email = "That address doesn't look right — check the domain.";
  } else if (email.length > 160) {
    errors.email = "That address is too long to be real.";
  }

  if (company.length > 80) {
    errors.company = "Keep the company name under 80 characters.";
  }

  if (!oneOf(need, NEED_OPTIONS)) {
    errors.need = "Pick the closest option; guessing is fine.";
  }

  if (!oneOf(budget, BUDGET_OPTIONS)) {
    errors.budget = "Pick the closest option; guessing is fine.";
  }

  if (!oneOf(timeline, TIMELINE_OPTIONS)) {
    errors.timeline = "Pick the closest option; guessing is fine.";
  }

  if (message.length > 500) {
    errors.message = "Keep it under 500 characters; we'll ask the rest on the call.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: { name, email, company, need, budget, timeline, message },
  };
}
