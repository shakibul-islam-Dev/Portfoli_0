import { getApiConfig, debugLog } from "@/lib/api/config";
import type { ContactFormValues } from "@/app/Components/contact/types";

export const dynamic = "force-dynamic";

function isValidPayload(value: unknown): value is ContactFormValues {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<ContactFormValues>;
  return (
    typeof data.name === "string" &&
    data.name.trim().length > 0 &&
    typeof data.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
    typeof data.message === "string" &&
    data.message.trim().length > 0 &&
    data.message.length <= 4000
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return Response.json(
      { error: "Missing or invalid name, email, or message" },
      { status: 422 },
    );
  }

  const { contactUrl, contactToken } = getApiConfig();

  if (!contactUrl) {
    // Mock mode: no backend configured. Log only in debug mode; never log PII by default.
    debugLog("contact submission received (mock mode)", {
      topic: body.topic,
      name: body.name,
    });
    return Response.json({
      ok: true,
      mode: "mock",
      message: "Received locally. Set CONTACT_API_URL to deliver messages.",
    });
  }

  try {
    debugLog(`Forwarding contact submission to ${contactUrl}`);
    const res = await fetch(contactUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(contactToken ? { Authorization: `Bearer ${contactToken}` } : {}),
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`[contact] upstream returned ${res.status} ${res.statusText}`);
      return Response.json(
        { error: "Message could not be delivered right now" },
        { status: 502 },
      );
    }

    return Response.json({ ok: true, mode: "upstream" });
  } catch (error) {
    console.error("[contact] upstream request failed", error);
    return Response.json({ error: "Message could not be delivered" }, { status: 502 });
  }
}
