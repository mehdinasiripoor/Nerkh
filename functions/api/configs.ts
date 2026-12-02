// functions/api/[[path]].ts
export const onRequest = async (context) => {
  const { request, params } = context;
  const url = new URL(request.url);

  // The target API base URL
  const API_TARGET = "https://www.tala.ir";

  // Construct the target URL by combining the base URL with the requested path and query
  const targetUrl = new URL(
    params.path ? params.path.join("/") : "",
    API_TARGET,
  );
  targetUrl.search = url.search; // Preserve query parameters

  // Clone the request headers
  const proxyHeaders = new Headers(request.headers);
  // Remove headers that can cause issues when forwarding to a different host
  proxyHeaders.delete("Host");
  proxyHeaders.delete("cf-connecting-ip");
  proxyHeaders.delete("cf-ipcountry");
  proxyHeaders.delete("cf-ray");
  proxyHeaders.delete("cf-visitor");

  // Prepare the request to the external API
  const proxyRequest = new Request(targetUrl.toString(), {
    method: request.method,
    headers: proxyHeaders,
    body: request.body,
    redirect: "manual", // Important: do not follow redirects automatically
  });

  // Fetch data from the external API
  const response = await fetch(proxyRequest);

  // Create a new response to send back to the browser
  const newResponse = new Response(response.body, response);

  // Optional but recommended: Handle Set-Cookie headers to ensure they are correctly scoped
  // This helps the browser accept the cookie as first-party.
  const setCookie = response.headers.get("Set-Cookie");
  if (setCookie) {
    // You may need to adjust the domain rewriting logic depending on how tala.ir sets cookies
    // For example, removing the Domain attribute makes it host-only (first-party).
    // newResponse.headers.set('Set-Cookie', setCookie.replace(/Domain=[^;]+;?/gi, ''));
  }

  return newResponse;
};
