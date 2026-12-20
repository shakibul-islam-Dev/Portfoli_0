import { getApiConfig } from "@/lib/api/config";

export const dynamic = "force-dynamic";

export function GET() {
  const { cmsUrl, contactUrl } = getApiConfig();
  return Response.json({
    status: "ok",
    cms: cmsUrl ? "configured" : "local-content",
    contact: contactUrl ? "configured" : "mock-handler",
    time: new Date().toISOString(),
  });
}
