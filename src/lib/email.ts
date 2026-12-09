const DEFAULT_FROM = "ELEVARO <no-reply@elevaro.example>";

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

export function absoluteUrl(path: string): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function isEmailDeliveryConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

interface TransactionalEmail {
  to: string;
  subject: string;
  text: string;
}

/**
 * Sends a transactional email through Resend when configured. Without an API
 * key the message is logged so local development can still follow the link.
 */
export async function sendTransactionalEmail(
  input: TransactionalEmail,
): Promise<{ delivered: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.info(
      [
        "",
        "──────── ELEVARO transactional email (not delivered) ────────",
        `To: ${input.to}`,
        `Subject: ${input.subject}`,
        "",
        input.text,
        "─────────────────────────────────────────────────────────────",
        "",
      ].join("\n"),
    );

    return { delivered: false };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM ?? DEFAULT_FROM,
        to: [input.to],
        subject: input.subject,
        text: input.text,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Transactional email failed", response.status, detail);
      return { delivered: false };
    }

    return { delivered: true };
  } catch (error) {
    console.error("Transactional email failed", error);
    return { delivered: false };
  }
}
