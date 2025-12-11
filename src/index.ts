/// <reference types="node" />

export interface Env {
  GOOGLE_SAFE_BROWSING_KEY: string;
  PROXY_SECRET: string;
}

export default {
  async fetch(request : Request, env : Env) {
	const apiKey = env.GOOGLE_SAFE_BROWSING_KEY;
    if (request.method !== "POST") {
      return new Response("Use POST", { status: 405 });
    }

    const body = await request.json();
    if (!body || typeof body !== 'object' || !('url' in body)) {
      return new Response("Invalid request body", { status: 400 });
    }
    
    const { url } = body as { url: string };
    if (!url) {
      return new Response("Missing url", { status: 400 });
    }

	const reqSecret = request.headers.get("X-Proxy-Secret");
	if (!reqSecret || reqSecret !== env.PROXY_SECRET) {
		return new Response("Unauthorized", { status: 401 });
	}

    // Build request for Google Safe Browsing API
    const googleReq = {
      client: {
        clientId: "your-extension",
        clientVersion: "1.0"
      },
      threatInfo: {
        threatTypes: [
          "MALWARE",
          "SOCIAL_ENGINEERING",
          "UNWANTED_SOFTWARE",
          "POTENTIALLY_HARMFUL_APPLICATION"
        ],
        platformTypes: ["ANY_PLATFORM"],
        threatEntryTypes: ["URL"],
        threatEntries: [{ url }]
      }
    };

    const res = await fetch(
      "https://safebrowsing.googleapis.com/v4/threatMatches:find?key=" +
        apiKey,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(googleReq)
      }
    );

    // Pass Google’s result directly through
    const data = await res.json();

    return new Response(JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        // allow your extension to call it
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
};