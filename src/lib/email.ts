// Sends transactional emails straight from the browser via EmailJS.
//
// Setup (one-time, by you):
//   1. Create a free account at https://www.emailjs.com
//   2. Add an Email Service (e.g. connect your Gmail) -> gives a SERVICE ID
//   3. Create an Email Template with these variables in the body/subject:
//        {{to_name}}, {{to_email}}, {{subject}}, {{message}}
//      and set the template's "To Email" field to: {{to_email}}
//      -> gives a TEMPLATE ID
//   4. Copy your PUBLIC KEY (Account -> General)
//   5. Put all three in .env (VITE_EMAILJS_*), then restart the dev server.
//
// NOTE: like the Airtable token, these IDs ship in the browser bundle. The
// public key is meant to be public, but keep usage limits/allowed origins
// configured in your EmailJS dashboard.

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export function isEmailConfigured(): boolean {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
}

type TemplateParams = {
  to_name: string;
  to_email: string;
  subject: string;
  message: string;
};

async function send(params: TemplateParams): Promise<void> {
  if (!isEmailConfigured()) {
    throw new Error(
      "Email isn't configured. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID and VITE_EMAILJS_PUBLIC_KEY to your .env file, then restart the dev server.",
    );
  }

  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: params,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Email send failed (${res.status}). ${detail}`);
  }
}

/** Booking confirmation to the guest's email after a reservation. */
export async function sendReservationEmail(data: {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  request: string;
}): Promise<void> {
  const first = data.name.split(" ")[0] || "there";
  const message =
    `Hi ${first},\n\n` +
    `Thank you for booking with Velvet Bean Cafe! Your reservation is confirmed:\n\n` +
    `• Name: ${data.name}\n` +
    `• Date: ${data.date}\n` +
    `• Time: ${data.time}\n` +
    `• Guests: ${data.guests}\n` +
    (data.request ? `• Special request: ${data.request}\n` : "") +
    `\nWe can't wait to welcome you. If you need to make any changes, just reply to this email or call us on +1 (415) 555-0188.\n\n` +
    `Warmly,\nThe Velvet Bean Team`;

  await send({
    to_name: data.name,
    to_email: data.email,
    subject: "Your Velvet Bean reservation is confirmed ☕",
    message,
  });
}

/** Welcome / sign-in notification to the email entered on the auth form. */
export async function sendWelcomeEmail(
  email: string,
  name: string,
  kind: "signup" | "login",
): Promise<void> {
  const first = (name || email.split("@")[0] || "there").split(" ")[0];
  const message =
    kind === "signup"
      ? `Hi ${first},\n\nWelcome to Velvet Bean Cafe! Your account is all set. ` +
        `Pull up a velvet chair — your first cup is on us on your next visit.\n\n` +
        `See you soon,\nThe Velvet Bean Team`
      : `Hi ${first},\n\nYou just signed in to your Velvet Bean Cafe account. ` +
        `If this wasn't you, please let us know at hello@velvetbean.cafe.\n\n` +
        `Warmly,\nThe Velvet Bean Team`;

  await send({
    to_name: first,
    to_email: email,
    subject: kind === "signup" ? "Welcome to Velvet Bean ☕" : "New sign-in to your Velvet Bean account",
    message,
  });
}
