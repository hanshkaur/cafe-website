// Lightweight Airtable REST client for submitting form data.
//
// NOTE: This runs in the browser, so the token below ships in the client
// bundle. That's fine for local/demo use, but for a public deployment you
// should move these calls behind a small backend proxy that keeps the token
// secret. See README / .env.example.

const TOKEN = import.meta.env.VITE_AIRTABLE_TOKEN as string | undefined;
const BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID as string | undefined;
const TABLE = (import.meta.env.VITE_AIRTABLE_TABLE as string | undefined) ?? "Reservations";

export type ReservationPayload = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  request: string;
};

/** True when the Airtable env vars are present. */
export function isAirtableConfigured(): boolean {
  return Boolean(TOKEN && BASE_ID);
}

/** Send one reservation to the Airtable "Reservations" table. Throws on failure. */
export async function submitReservation(data: ReservationPayload): Promise<void> {
  if (!TOKEN || !BASE_ID) {
    throw new Error(
      "Airtable isn't configured. Add VITE_AIRTABLE_TOKEN and VITE_AIRTABLE_BASE_ID to your .env file, then restart the dev server.",
    );
  }

  const res = await fetch(
    `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(TABLE)}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        typecast: true,
        records: [
          {
            fields: {
              Name: data.name,
              "Phone Number": data.phone,
              Email: data.email,
              Date: data.date,
              time: data.time,
              // "Guests" is a number field; "9+" becomes 9.
              Guests: parseInt(data.guests, 10) || 0,
              "Special Request": data.request,
            },
          },
        ],
      }),
    },
  );

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Airtable request failed (${res.status}). ${detail}`);
  }
}
