export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      // /api/xyz  ->  https://www.tala.ir/xyz
      const target = new URL(
        url.pathname.replace(/^\/api/, "") + url.search,
        "https://www.tala.ir",
      );

      const proxied = new Request(target, request);
      proxied.headers.set("Host", "www.tala.ir");

      const response = await fetch(proxied);

      // Optional: allow your own app to read the response
      const res = new Response(response.body, response);
      res.headers.set("Access-Control-Allow-Origin", url.origin);
      return res;
    }

    // everything else: serve the React build
    return env.ASSETS.fetch(request);
  },
};
