export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const target = new URL(
        url.pathname.replace(/^\/api/, "") + url.search,
        "https://www.tala.ir",
      );

      const headers = new Headers({
        "User-Agent":
          request.headers.get("User-Agent") ||
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36",
        Accept: "application/json, text/plain, */*",
        "Accept-Language": "fa,en-US;q=0.9,en;q=0.8",
        Referer: "https://www.tala.ir/",
        Origin: "https://www.tala.ir",
      });

      const response = await fetch(target, { method: "GET", headers });

      const res = new Response(response.body, response);
      res.headers.set("Cache-Control", "no-store");
      return res;
    }

    // everything else: serve the React build
    return env.ASSETS.fetch(request);
  },
};
