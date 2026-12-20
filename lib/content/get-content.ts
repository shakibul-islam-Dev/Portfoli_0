import { getApiConfig, debugLog } from "@/lib/api/config";
import { localContent } from "./local";
import type { SiteContent } from "./types";

function isSiteContent(value: unknown): value is SiteContent {
  if (!value || typeof value !== "object") return false;
  const data = value as Partial<SiteContent>;
  return Boolean(
    data.home &&
      data.about &&
      Array.isArray(data.skills) &&
      Array.isArray(data.projects) &&
      Array.isArray(data.experience) &&
      data.philosophy,
  );
}

export async function getSiteContent(): Promise<SiteContent> {
  const { cmsUrl, cmsToken } = getApiConfig();

  if (!cmsUrl) {
    debugLog("CMS_API_URL not set — using local content");
    return localContent;
  }

  try {
    debugLog(`Fetching content from ${cmsUrl}/content`);
    const res = await fetch(`${cmsUrl}/content`, {
      headers: cmsToken ? { Authorization: `Bearer ${cmsToken}` } : undefined,
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      console.error(`[content] CMS returned ${res.status} ${res.statusText}`);
      return localContent;
    }

    const data: unknown = await res.json();
    if (!isSiteContent(data)) {
      console.error("[content] CMS payload failed site content validation");
      return localContent;
    }

    return data;
  } catch (error) {
    console.error("[content] CMS fetch failed, using local content", error);
    return localContent;
  }
}
