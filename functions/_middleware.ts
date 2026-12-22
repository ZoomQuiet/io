// Anthropic crawler blocking (declaude-firewall), L2 fallback
// Keeps /robots.txt reachable so the opt-out can be read.
const UA_TOKENS = ["ClaudeBot", "Claude-SearchBot", "Claude-User", "Claude-Agent"];

export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  if (url.pathname === "/robots.txt") {
    return context.next();
  }
  const ua = context.request.headers.get("User-Agent") ?? "";
  const asn = (context.request.cf as { asn?: number } | undefined)?.asn;
  if (UA_TOKENS.some((token) => ua.includes(token)) || asn === 399358) {
    return new Response("Forbidden", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  return context.next();
};
