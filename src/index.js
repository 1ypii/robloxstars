const source = "https://raw.githubusercontent.com/1ypii/robloxstars/main/public/data/stars.json";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== "/data/stars.json" || request.method !== "GET") return env.ASSETS.fetch(request);

    const key = new Request(`${url.origin}/data/stars.json`);
    const cached = await caches.default.match(key);
    if (cached) return cached;

    let body = null;
    try {
      const res = await fetch(source, { cf: { cacheTtl: 0 } });
      if (res.ok) {
        const text = await res.text();
        if (Array.isArray(JSON.parse(text).stars)) body = text;
      }
    } catch {}

    if (!body) return env.ASSETS.fetch(key);

    const out = new Response(body, {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
      },
    });
    ctx.waitUntil(caches.default.put(key, out.clone()));
    return out;
  },
};
