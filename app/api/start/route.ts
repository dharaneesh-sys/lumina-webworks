import { NextResponse } from "next/server";
import { sendNotification } from "@/lib/mail";
import { allowRequest } from "@/lib/rate-limit";
import { hashIp, saveSubmission } from "@/lib/store";
import { validate } from "@/lib/validate";

export const runtime = "nodejs";

/* A human filling five fields takes longer than this. Bots do not. */
const MIN_FILL_MS = 3000;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Malformed request." }, { status: 400 });
  }

  const raw =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>)
      : {};

  /* Honeypot: a filled hidden field means a bot. Pretend success, store nothing. */
  const honeypot = raw._gotcha;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const startedAt =
    typeof raw.startedAt === "number" ? raw.startedAt : Number.NaN;
  if (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!allowRequest(hashIp(ip))) {
    return NextResponse.json(
      {
        message:
          "That is a few messages in a short time. Email hello@luminawebworks.com instead.",
      },
      { status: 429 },
    );
  }

  const result = validate(body);
  if (!result.ok) {
    return NextResponse.json({ errors: result.errors }, { status: 400 });
  }

  const source =
    typeof raw.source === "string"
      ? raw.source.slice(0, 200)
      : request.headers.get("referer");

  try {
    await saveSubmission({
      ...result.value,
      ipHash: hashIp(ip),
      userAgent: request.headers.get("user-agent"),
      source,
    });
  } catch (error) {
    console.error("[start] could not store submission", error);
    return NextResponse.json(
      {
        message:
          "Sending failed on our side, not yours. Email hello@luminawebworks.com and we'll pick it up from there.",
      },
      { status: 500 },
    );
  }

  try {
    await sendNotification(result.value, new Date().toISOString(), source);
  } catch (error) {
    /* The lead is already stored; a mail outage must not fail the submission. */
    console.error("[start] notification failed", error);
  }

  return NextResponse.json({ ok: true });
}
