import { NextRequest, NextResponse } from "next/server";
import { REGISTRATION_OPEN } from "@/lib/content";
import { sanitizeRegistration, validateRegistration } from "@/lib/validation";

export async function POST(req: NextRequest) {
  if (!REGISTRATION_OPEN) {
    return NextResponse.json(
      { ok: false, error: "Delegate registration is coming soon." },
      { status: 503 }
    );
  }
  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const cleaned = sanitizeRegistration(body);
  const errors = validateRegistration(cleaned);
  const firstError = Object.values(errors)[0];
  if (firstError) {
    return NextResponse.json({ ok: false, error: firstError, errors }, { status: 400 });
  }

  const scriptUrl = (process.env.GOOGLE_SCRIPT_URL || process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "").trim();
  if (!scriptUrl) {
    return NextResponse.json(
      { ok: false, error: "Registration endpoint is not configured yet. Add GOOGLE_SCRIPT_URL to your environment." },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cleaned),
      redirect: "follow",
      cache: "no-store",
    });

    const text = await res.text();
    let data: { ok?: boolean; error?: string; message?: string; firstName?: string; emailSent?: boolean } | null = null;
    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { ok: false, error: "Unexpected response from registration sheet. Check Apps Script deployment permissions." },
        { status: 502 }
      );
    }

    if (!res.ok || !data?.ok) {
      return NextResponse.json(
        { ok: false, error: data?.error || "Registration could not be saved. Please try again." },
        { status: res.ok ? 400 : 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      firstName: data.firstName || cleaned.fullName.split(/\s+/)[0],
      emailSent: data.emailSent ?? true,
      message: data.message || "Registration confirmed!",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not reach the registration service. Please try again shortly." },
      { status: 502 }
    );
  }
}
