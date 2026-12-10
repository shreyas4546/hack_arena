/**
 * Centralized event branding configuration.
 * Update these values to rebrand the frontend without touching database schemas or core logic.
 */
export const EVENT_BRANDING = {
  name: "HACKIGNITE",
  wordmarkFirst: "HACK",
  wordmarkAccent: "IGNITE",
  edition: "2K26",
  fullName: "HACKIGNITE 2K26",
  tagline: "Code. Compete. Conquer.",
  description:
    "HACKIGNITE 2K26: Real-time monitored hackathon system with automated anti-cheat, live deployment scoring, and strike enforcement.",
  logoPath: "/hackignite-logo.png",
  faviconPath: "/favicon.svg",
  csvPrefix: "hackignite",
  userAgentBrand: "HackIgnite/1.0",
} as const;
