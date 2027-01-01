export async function sendDirectEmail(payload: {
  subject: string;
  fields?: Record<string, string>;
  message?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const fields = payload.fields || {};

  try {
    const res = await fetch("/api/send-email/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      return { ok: true };
    }
  } catch {
    // Fall through to direct browser FormSubmit AJAX call
  }

  try {
    const fsRes = await fetch(
      "https://formsubmit.co/ajax/josiahchikwendu@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: payload.subject,
          _template: "table",
          _captcha: "false",
          ...fields,
          ...(payload.message && Object.keys(fields).length === 0
            ? { message: payload.message }
            : {}),
        }),
      }
    );
    const fsData = await fsRes.json().catch(() => ({}));
    if (
      fsRes.ok &&
      (fsData.success === true || fsData.success === "true")
    ) {
      return { ok: true };
    }
    return {
      ok: false,
      error:
        typeof fsData.message === "string" && fsData.message
          ? fsData.message
          : "Could not send email. Please try again.",
    };
  } catch {
    return {
      ok: false,
      error: "Could not connect to the email service. Please try again.",
    };
  }
}
