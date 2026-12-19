import type { WrappedSlide } from "@/types";

/** One huge number per screen, Spotify Wrapped style. */
export const wrappedSlides: WrappedSlide[] = [
  {
    kicker: "This year you turned a two-day job into",
    value: "< 1 hour",
    caption: "Workflow engineers at Capital One went from 2+ days per credit card fulfillment workflow to under an hour with the LLM tool you built with them.",
    source: "Capital One · 2026",
    gradient: "linear-gradient(160deg, #4facfe 0%, #1e3a8a 100%)",
  },
  {
    kicker: "Your configs came out structurally valid",
    value: "100%",
    caption: "Deterministic schema and graph checks, plus an LLM repair loop, on 70 held-out tests.",
    source: "Capital One · 2026",
    gradient: "linear-gradient(160deg, #22d3ee 0%, #0f172a 100%)",
  },
  {
    kicker: "Prompt-injection attempts resisted",
    value: "12 / 12",
    caption: "Token auth, rate limits, cost caps, and PII filters on the agents you built for TRAIL Lab's learning tools.",
    source: "TRAIL Lab · 2026",
    gradient: "linear-gradient(160deg, #f472b6 0%, #4c1d95 100%)",
  },
  {
    kicker: "Your agent lost to a lazy baseline. Then you found out why:",
    value: "6 calls",
    caption: "It burned its whole tool budget rediscovering game state. Doubling the budget took submissions from 32% to 74%, and fetching that context in code fixed the root cause.",
    source: "TRAIL Lab · 2026",
    gradient: "linear-gradient(160deg, #a78bfa 0%, #1e1b4b 100%)",
  },
  {
    kicker: "Students who signed up for MadLease",
    value: "500+",
    caption: "300+ listings, 550+ encrypted renter–lister chats, and zero scam reports since you shipped the review queue.",
    source: "MadLease · 2025–now",
    gradient: "linear-gradient(160deg, #1db954 0%, #052e16 100%)",
  },
  {
    kicker: "Retrieval lifted GPT-4o-mini from 56% to",
    value: "61%",
    caption: "On 2,200+ CPA exam questions, with a citation-grounded RAG system over 50,000+ tax documents, for under $5 in total compute.",
    source: "Denari · 2025",
    gradient: "linear-gradient(160deg, #fbbf24 0%, #7c2d12 100%)",
  },
];
