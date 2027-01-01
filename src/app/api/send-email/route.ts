import { NextRequest, NextResponse } from "next/server";

const RECIPIENT_EMAIL = "josiahchikwendu@gmail.com";

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const subject =
      typeof payload.subject === "string" && payload.subject.trim()
        ? payload.subject.trim()
        : "Website Inquiry - Church of Christ, Lawanson";
    const fields: Record<string, string> =
      payload.fields && typeof payload.fields === "object" ? payload.fields : {};

    const textLines = Object.entries(fields)
      .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== "")
      .map(([key, val]) => `${key}: ${String(val).trim()}`);

    const messageText =
      typeof payload.message === "string" && payload.message.trim()
        ? payload.message.trim()
        : textLines.join("\n");

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Church of Christ Lawanson <onboarding@resend.dev>",
          to: [RECIPIENT_EMAIL],
          subject,
          text: messageText,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        return NextResponse.json(
          { ok: false, error: `Email service error: ${errText}` },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: "resend" });
    }

    const origin =
      req.headers.get("origin") ||
      req.headers.get("referer") ||
      "https://church-of-christ-lawanson.vercel.app";

    const formSubmitRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Referer: origin,
          "User-Agent": "Mozilla/5.0 (compatible; COCLawansonWebsite/1.0)",
        },
        body: JSON.stringify({
          _subject: subject,
          _template: "table",
          _captcha: "false",
          ...fields,
          ...(messageText && Object.keys(fields).length === 0
            ? { message: messageText }
            : {}),
        }),
      }
    );

    const formSubmitData = await formSubmitRes.json().catch(() => null);
    if (
      !formSubmitRes.ok ||
      !formSubmitData ||
      (formSubmitData.success !== true && formSubmitData.success !== "true")
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            (formSubmitData && formSubmitData.message) ||
            "Unable to deliver email from server.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, provider: "formsubmit" });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "Failed to send email.",
      },
      { status: 500 }
    );
  }
}
