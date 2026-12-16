import { NextResponse } from "next/server";

interface EnquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  organization?: string;
  track?: string;
  interest?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EnquiryPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const organization = body.organization?.trim() ?? "";
    const track = body.track?.trim() ?? "product";
    const interest = body.interest?.trim() ?? "General Enquiry";
    const notes = body.notes?.trim() ?? "";

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid name and email address." },
        { status: 400 }
      );
    }

    const referenceId = `PV-${Date.now().toString(36).toUpperCase()}`;
    let forwarded = false;

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          name,
          email,
          phone,
          organization,
          track,
          interest,
          notes,
          receivedAt: new Date().toISOString(),
        }),
      });
      if (res.ok) forwarded = true;
    }

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail =
      process.env.ENQUIRY_TO_EMAIL ||
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      "hello@panvitalabs.com";

    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "PanVita Labs Enquiries <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[PanVita Enquiry ${referenceId}] ${interest}`,
          text: [
            `Reference: ${referenceId}`,
            `Track: ${track}`,
            `Interest: ${interest}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || "-"}`,
            `Organization: ${organization || "-"}`,
            "",
            "Notes:",
            notes || "-",
          ].join("\n"),
        }),
      });
      if (res.ok) forwarded = true;
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      forwarded,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process enquiry right now." },
      { status: 400 }
    );
  }
}
