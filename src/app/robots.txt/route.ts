import { SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

/**
 * Everything on the site is public and free, so all crawlers are allowed.
 * AI/LLM agents are declared explicitly rather than relying on the wildcard:
 * `OAI-SearchBot` and `ChatGPT-User` are what surface pages inside ChatGPT
 * answers, and `GPTBot`/`PerplexityBot` feed the assistants' indexes — these
 * are first-class acquisition channels for this site.
 *
 * `Content-Signal` is a preference (Cloudflare Content Signals Policy, IETF
 * draft), not enforcement, and Google Search does not act on it. It states
 * that search indexing, AI input and model training are all welcome.
 */
const AI_AGENTS = [
  "GPTBot", // OpenAI training crawler
  "OAI-SearchBot", // OpenAI search index (powers ChatGPT citations)
  "ChatGPT-User", // on-demand fetch when a ChatGPT user opens a link
  "PerplexityBot", // Perplexity index
  "ClaudeBot", // Anthropic training/index crawler
  "Google-Extended", // Google's Gemini/Bard training crawler
  "Applebot-Extended", // Apple Foundation Models training crawler
  "Bytespider", // ByteDance/TikTok AI index
  "Cohere-AI", // Cohere training crawler
  "Diffbot", // Diffbot AI index
];

const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

export function GET(): Response {
  const lines: string[] = [];
  for (const agent of ["*", ...AI_AGENTS]) {
    lines.push(`User-Agent: ${agent}`);
    lines.push("Allow: /");
    lines.push(`Content-Signal: ${CONTENT_SIGNAL}`);
    lines.push("");
  }
  lines.push(`Sitemap: ${SITE_URL}/sitemap.xml`);
  lines.push("");
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
