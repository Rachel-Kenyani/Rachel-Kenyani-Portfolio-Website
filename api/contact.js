/* global process */
/**
 * POST /api/contact: sends a contact-form message to Rachel's inbox through Resend.
 * Needs RESEND_API_KEY in the Vercel project. CONTACT_TO and CONTACT_FROM are optional.
 * With TURNSTILE_SECRET_KEY set, every message must carry a valid Cloudflare Turnstile token.
 */
const MIN_FILL_MS = 3000;

/** True when the form was open long enough for a person to have filled it in. */
export function filledByPerson(startedAt, now = Date.now()) {
  const started = Number(startedAt);
  return Number.isFinite(started) && started > 0 && now - started >= MIN_FILL_MS;
}

/** Asks Cloudflare whether the Turnstile token is genuine and unused. */
async function passesTurnstile(token, secret, ip) {
  if (typeof token !== "string" || !token) {
    return false;
  }
  const form = new URLSearchParams({ secret, response: token });
  if (ip) {
    form.set("remoteip", ip);
  }
  try {
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const outcome = await result.json();
    return outcome.success === true;
  } catch {
    return false;
  }
}
const LIMITS = { name: 100, email: 200, phone: 40, subject: 150, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

/** Trims each field and returns an error message, or null when the form is valid. */
export function validate(body) {
  const fields = {};
  for (const key of Object.keys(LIMITS)) {
    fields[key] = typeof body?.[key] === "string" ? body[key].trim() : "";
  }
  for (const key of ["name", "email", "subject", "message"]) {
    if (!fields[key]) {
      return { error: `Please add your ${key}.` };
    }
  }
  for (const [key, max] of Object.entries(LIMITS)) {
    if (fields[key].length > max) {
      return { error: `Your ${key} is too long.` };
    }
  }
  if (!EMAIL_PATTERN.test(fields.email)) {
    return { error: "Please check your email address." };
  }
  return { fields };
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }
  const body = typeof request.body === "string" ? JSON.parse(request.body || "{}") : request.body;

  // Honeypot: people never see this field, bots fill it. Pretend success.
  if (body?.website) {
    return response.status(200).json({ ok: true });
  }

  if (!filledByPerson(body?.startedAt)) {
    return response.status(400).json({ error: "That was quicker than expected. Please wait a moment and send it again." });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const ip = String(request.headers?.["x-forwarded-for"] ?? "").split(",")[0].trim();
    if (!(await passesTurnstile(body?.turnstile, turnstileSecret, ip))) {
      return response.status(400).json({ error: "We couldn't confirm you're not a bot. Please try again." });
    }
  }

  const { error, fields } = validate(body);
  if (error) {
    return response.status(400).json({ error });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return response.status(500).json({ error: "The form isn't set up yet. Please email me directly." });
  }

  const rows = [
    ["Name", fields.name],
    ["Email", fields.email],
    ["Phone", fields.phone || "Not given"],
    ["Subject", fields.subject],
  ];
  const html = `${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("")}
<p style="white-space:pre-wrap">${escapeHtml(fields.message)}</p>`;
  const text = `${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${fields.message}`;

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio contact <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "rachelkenyani@gmail.com"],
      reply_to: fields.email,
      subject: `Portfolio: ${fields.subject}`,
      html,
      text,
    }),
  });

  if (!sent.ok) {
    return response.status(502).json({ error: "Your message didn't send. Please try again or email me directly." });
  }
  return response.status(200).json({ ok: true });
}
