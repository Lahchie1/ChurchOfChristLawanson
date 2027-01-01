export async function sendDirectEmail(payload: {
  subject: string;
  fields?: Record<string, string>;
  message?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const res = await fetch("/api/send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    return {
      ok: false,
      error: data.error || "Could not send email. Please try again.",
    };
  }
  return { ok: true };
}
