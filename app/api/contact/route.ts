import { NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";
import { site } from "@/lib/site";
const MAX_BODY_BYTES = 16000;
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))
    return NextResponse.json({ error: "Please send the enquiry as JSON." }, { status: 415 });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin && origin !== site.url)
    return NextResponse.json({ error: "This enquiry could not be accepted." }, { status: 403 });
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES)
    return NextResponse.json({ error: "Your enquiry is too large." }, { status: 413 });
  let raw: unknown;
  const reader = request.body?.getReader();
  if (!reader)
    return NextResponse.json({ error: "Please send a valid enquiry." }, { status: 400 });
  try {
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { value, done } = await reader.read();
      if (done)
        break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return NextResponse.json({ error: "Your enquiry is too large." }, { status: 413 });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    raw = JSON.parse(new TextDecoder().decode(bytes));
  }
  catch {
    return NextResponse.json({ error: "Please send a valid enquiry." }, { status: 400 });
  }
  finally {
    reader.releaseLock();
  }
  const result = validateContact(raw);
  if (result.error || !result.data)
    return NextResponse.json({ error: result.error }, { status: 400 });
  const data = result.data;
  if (data.website)
    return NextResponse.json({ success: true });
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact email configuration is missing.");
    return NextResponse.json({ error: "The form is temporarily unavailable. Please email contact@ovelah.com." }, { status: 503 });
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Ovelah Website <website@ovelah.com>", to, reply_to: data.email,
        subject: `Demo enquiry: ${data.company} — ${data.name}`,
        text: [
          `Name: ${data.name}`, `Email: ${data.email}`, `Business: ${data.company}`,
          `Interest: ${data.industry || "General demo"}`, `Team size: ${data.teamSize || "Not supplied"}`,
          `Expected users: ${data.users || "Not supplied"}`, "", "Enquiry:", data.message, "",
          `Campaign source: ${data.utm_source || "Not supplied"}`, `Campaign medium: ${data.utm_medium || "Not supplied"}`, `Campaign: ${data.utm_campaign || "Not supplied"}`,
          "", "This is a requested enquiry response, not consent to marketing.",
        ].join("\n"),
      }),
    });
    if (!response.ok) {
      // Keep provider payloads and enquiry data out of application logs.
      console.error("Contact email delivery failed with status", response.status);
      return NextResponse.json({ error: "We could not send your enquiry. Please try again or email contact@ovelah.com." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  }
  catch {
    console.error("Contact email provider could not be reached.");
    return NextResponse.json({ error: "We could not send your enquiry. Please try again or email contact@ovelah.com." }, { status: 502 });
  }
}
