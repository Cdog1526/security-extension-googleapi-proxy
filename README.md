This project deploys a tiny proxy server that routes requests from my extensions project to the Google safe browsing API.

Since it's using my API key, I have it set up so that you need to pass in a secret as part of the call. PROXY_SECRET
Speaking of calling,
const res = await fetch("https://safe-browsing-proxy.cdog1526-adblock.workers.dev", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Proxy-Secret": "SUPER_SECRET_KEY_123"
  },
  body: JSON.stringify({ url })
});

How to set API KEY when testing locally [this does not work right now, wip]

$env:GOOGLE_SAFE_BROWSING_KEY="your_api_key_here"
wrangler dev

Then, from git bash, test using:

curl -X POST -H "Content-Type: application/json" \
  -d '{"url":"http://example.com"}' \
  http://127.0.0.1:8787

For production,
wrangler secret put GOOGLE_SAFE_BROWSING_KEY
wrangler deploy

Link is at https://safe-browsing-proxy.cdog1526-adblock.workers.dev
