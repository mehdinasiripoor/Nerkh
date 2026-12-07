export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const UA =
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36";

      const target = new URL(
        url.pathname.replace(/^\/api/, "") + url.search,
        "https://www.tala.ir",
      );
      const response = await fetch(target, {
        headers: {
          "User-Agent": UA,
          Accept: "application/json, text/javascript, */*; q=0.01",
          Referer: "https://www.tala.ir/",
          "X-Requested-With": "XMLHttpRequest",
          Cookie: "_trc=1796062047a97ea3db450da9d3c22cc7b158f4d515",
        },
      });

      const res = new Response(response.body, response);
      res.headers.set("Cache-Control", "no-store");
      return res;
    }
    // everything else: serve the React build
    return env.ASSETS.fetch(request);
  },
};
