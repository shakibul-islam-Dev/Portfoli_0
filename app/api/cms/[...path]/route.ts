import { getApiConfig, debugLog } from "@/lib/api/config";

export const dynamic = "force-dynamic";

type Ctx = RouteContext<"/api/cms/[...path]">;

async function proxy(request: Request, ctx: Ctx) {
  const { cmsUrl, cmsToken } = getApiConfig();
  const { path } = await ctx.params;
  const targetPath = path.join("/");

  if (!cmsUrl) {
    return Response.json(
      { error: "CMS_API_URL is not configured" },
      { status: 503 },
    );
  }

  const incoming = new URL(request.url);
  const target = new URL(`${cmsUrl}/${targetPath}`);
  target.search = incoming.search;

  const headers = new Headers(request.headers);
  headers.delete("host");
  if (cmsToken) headers.set("Authorization", `Bearer ${cmsToken}`);

  debugLog(`proxying ${request.method} ${target.toString()}`);

  try {
    const res = await fetch(target, {
      method: request.method,
      headers,
      body:
        request.method === "GET" || request.method === "HEAD"
          ? undefined
          : await request.text(),
      cache: "no-store",
    });

    const responseHeaders = new Headers();
    const contentType = res.headers.get("content-type");
    if (contentType) responseHeaders.set("content-type", contentType);

    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("[cms proxy] upstream request failed", error);
    return Response.json({ error: "CMS request failed" }, { status: 502 });
  }
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE };
