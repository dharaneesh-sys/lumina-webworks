"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BUDGET_OPTIONS, NEED_OPTIONS, TIMELINE_OPTIONS } from "@/lib/validate";

type Errors = Record<string, string>;

const FALLBACK_ERROR =
  "Sending failed on our side, not yours. Email hello@luminawebworks.com and we'll pick it up from there.";

export function StartForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setPending(true);
    setErrors({});
    setFormError(null);

    const entries = new FormData(event.currentTarget);
    const payload = {
      name: entries.get("name"),
      email: entries.get("email"),
      company: entries.get("company"),
      need: entries.get("need"),
      budget: entries.get("budget"),
      timeline: entries.get("timeline"),
      message: entries.get("message"),
      _gotcha: entries.get("_gotcha"),
      source:
        typeof window === "undefined"
          ? null
          : new URLSearchParams(window.location.search).get("utm_source"),
      startedAt,
    };

    try {
      const response = await fetch("/api/start", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        router.push("/start/thank-you");
        return;
      }

      const data = (await response.json().catch(() => ({}))) as {
        errors?: Errors;
        message?: string;
      };

      setErrors(data.errors ?? {});
      setFormError(data.message ?? FALLBACK_ERROR);
    } catch {
      setFormError(FALLBACK_ERROR);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: "grid", gap: 20 }}>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="_gotcha">Leave this field empty</label>
        <input
          id="_gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            className="input"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <p className="field-error" id="name-error" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className="input"
            autoComplete="email"
            inputMode="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p className="field-error" id="email-error" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="company">Company (optional)</label>
        <input
          id="company"
          name="company"
          className="input"
          autoComplete="organization"
          aria-invalid={errors.company ? true : undefined}
          aria-describedby={errors.company ? "company-error" : undefined}
        />
        {errors.company ? (
          <p className="field-error" id="company-error" role="alert">
            {errors.company}
          </p>
        ) : null}
      </div>

      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div className="field">
          <label htmlFor="need">What do you need?</label>
          <select
            id="need"
            name="need"
            className="select"
            defaultValue=""
            aria-invalid={errors.need ? true : undefined}
            aria-describedby={errors.need ? "need-error" : undefined}
          >
            <option value="">Select one</option>
            {NEED_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.need ? (
            <p className="field-error" id="need-error" role="alert">
              {errors.need}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="budget">Budget</label>
          <select
            id="budget"
            name="budget"
            className="select"
            defaultValue=""
            aria-invalid={errors.budget ? true : undefined}
            aria-describedby={errors.budget ? "budget-error" : undefined}
          >
            <option value="">Select one</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.budget ? (
            <p className="field-error" id="budget-error" role="alert">
              {errors.budget}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="timeline">Timeline</label>
        <select
          id="timeline"
          name="timeline"
          className="select"
          defaultValue=""
          aria-invalid={errors.timeline ? true : undefined}
          aria-describedby={errors.timeline ? "timeline-error" : undefined}
        >
          <option value="">Select one</option>
          {TIMELINE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.timeline ? (
          <p className="field-error" id="timeline-error" role="alert">
            {errors.timeline}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="message">Anything else (optional)</label>
        <textarea
          id="message"
          name="message"
          className="textarea"
          maxLength={500}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p className="field-error" id="message-error" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      {formError ? (
        <p className="field-error" role="alert">
          {formError}
        </p>
      ) : null}

      <div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={pending}
          aria-disabled={pending}
        >
          {pending ? "Sending…" : "Send it"}
        </button>
        <p className="form-note" style={{ marginTop: 12 }}>
          We reply within one business day. No newsletter, no CRM sequence.
        </p>
      </div>
    </form>
  );
}
