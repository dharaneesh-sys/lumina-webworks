import nodemailer from "nodemailer";
import type { Submission } from "./validate";

function internalBody(
  input: Submission,
  receivedAt: string,
  source: string | null,
): string {
  return [
    `${input.name} — ${input.company || "no company given"}`,
    input.email,
    "",
    `Need:     ${input.need}`,
    `Budget:   ${input.budget}`,
    `Timeline: ${input.timeline}`,
    "",
    input.message || "(no message)",
    "",
    `Received ${receivedAt} · source ${source ?? "direct"}`,
    "Reply within one business day.",
  ].join("\n");
}

function autoReplyBody(input: Submission): string {
  const firstName = input.name.split(" ")[0] || "there";

  return [
    `Hi ${firstName},`,
    "",
    "Thanks — this is a real inbox and one of us reads it, not a form robot.",
    "You will hear back within one business day.",
    "",
    "If it is urgent, the WhatsApp number in the footer reaches a phone.",
    "",
    "Meanwhile, the work is here: https://luminawebworks.com/work",
    "",
    "— Lumina Webworks",
  ].join("\n");
}

/**
 * Sends the internal notification and the auto-reply. Without SMTP configured
 * the submission is still stored, and the message is printed so a developer
 * can see exactly what would have gone out.
 */
export async function sendNotification(
  input: Submission,
  receivedAt: string,
  source: string | null,
): Promise<void> {
  const host = process.env.SMTP_HOST;
  const to = process.env.MAIL_TO;
  const from = process.env.SMTP_USER ?? to;

  if (!host || !to || !from) {
    console.info(
      "[mail] SMTP not configured — submission stored, no email sent.",
      { name: input.name, email: input.email, need: input.need },
    );
    return;
  }

  const port = Number(process.env.SMTP_PORT ?? 465);
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS ?? "" }
      : undefined,
  });

  try {
    await transport.sendMail({
      from: `Lumina Webworks <${from}>`,
      to,
      replyTo: input.email,
      subject: `[New enquiry] ${input.need} · ${input.budget} · ${input.company || input.name}`,
      text: internalBody(input, receivedAt, source),
    });

    await transport.sendMail({
      from: `Lumina Webworks <${from}>`,
      to: input.email,
      replyTo: to,
      subject: "We have your message — Lumina Webworks",
      text: autoReplyBody(input),
    });
  } finally {
    transport.close();
  }
}
