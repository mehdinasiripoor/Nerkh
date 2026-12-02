export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Handle API requests
    if (url.pathname.startsWith("/api/")) {
      try {
        // Remove /api from the incoming path
        const apiPath = url.pathname.replace(/^\/api/, "");

        // Build the external API URL
        const apiUrl = new URL(apiPath + url.search, "https://www.tala.ir");

        // Prepare headers for the external API
        const headers = new Headers();

        headers.set("Accept", "application/json, text/plain, */*");

        headers.set("Accept-Language", "fa,en-US;q=0.9,en;q=0.8");

        // The upstream API may check these headers
        headers.set("Origin", "https://www.tala.ir");
        headers.set("Referer", "https://www.tala.ir/");

        // Request the external API
        const response = await fetch(apiUrl.toString(), {
          method: "GET",
          headers,
          redirect: "follow",
        });

        // Return the API response to your React app
        return new Response(response.body, {
          status: response.status,
          headers: {
            "Content-Type":
              response.headers.get("Content-Type") || "application/json",
            "Cache-Control": "no-store",
          },
        });
      } catch (error) {
        return Response.json(
          {
            error: "Failed to fetch external API",
            message: error.message,
          },
          { status: 502 },
        );
      }
    }

    // Serve the React application
    return env.ASSETS.fetch(request);
  },
};
