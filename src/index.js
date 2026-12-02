export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      try {
        // Step 1: Initialize a session with Tala
        const homeResponse = await fetch("https://www.tala.ir/", {
          headers: {
            "User-Agent": request.headers.get("User-Agent") || "Mozilla/5.0",
            Accept: "text/html,application/xhtml+xml",
          },
        });

        // Step 2: Extract cookies returned by Tala
        const setCookies = homeResponse.headers.getSetCookie();

        const cookies = setCookies
          .map((cookie) => cookie.split(";")[0])
          .join("; ");

        console.log("Tala session cookies:", setCookies.length);

        // Step 3: Request the API using the session
        const apiPath = url.pathname.replace(/^\/api/, "");
        const apiUrl = new URL(apiPath + url.search, "https://www.tala.ir");

        const apiResponse = await fetch(apiUrl, {
          headers: {
            "User-Agent": request.headers.get("User-Agent") || "Mozilla/5.0",
            Accept: "application/json, text/plain, */*",
            "Accept-Language": "fa,en-US;q=0.9,en;q=0.8",
            Origin: "https://www.tala.ir",
            Referer: "https://www.tala.ir/",
            ...(cookies ? { Cookie: cookies } : {}),
          },
        });

        const data = await apiResponse.text();

        return new Response(data, {
          status: apiResponse.status,
          headers: {
            "Content-Type":
              apiResponse.headers.get("Content-Type") || "application/json",
            "Cache-Control": "no-store",
          },
        });
      } catch (error) {
        return Response.json({ error: error.message }, { status: 502 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
