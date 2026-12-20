export type ApiConfig = {
  cmsUrl: string;
  cmsToken: string;
  contactUrl: string;
  contactToken: string;
  debug: boolean;
};

export function getApiConfig(): ApiConfig {
  return {
    cmsUrl: (process.env.CMS_API_URL ?? "").trim().replace(/\/$/, ""),
    cmsToken: (process.env.CMS_API_TOKEN ?? "").trim(),
    contactUrl: (process.env.CONTACT_API_URL ?? "").trim().replace(/\/$/, ""),
    contactToken: (process.env.CONTACT_API_TOKEN ?? "").trim(),
    debug: process.env.DEBUG_API === "true",
  };
}

export function debugLog(message: string, meta?: unknown) {
  const { debug } = getApiConfig();
  if (debug) console.info(`[api] ${message}`, meta ?? "");
}
