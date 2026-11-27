/**
 * Navitas integration configuration.
 *
 * DEMO MODE is the default. The site only switches to LIVE mode when
 * NEXT_PUBLIC_NAVITAS_MODE=live AND an official portal URL supplied by
 * Navitas for this practice is configured. No credentials are ever stored
 * in the front end.
 */

export type NavitasMode = "demo" | "live";

const rawMode = (process.env.NEXT_PUBLIC_NAVITAS_MODE || "demo").toLowerCase();
const portalUrl = process.env.NEXT_PUBLIC_NAVITAS_PORTAL_URL || "";
const embedUrl = process.env.NEXT_PUBLIC_NAVITAS_EMBED_URL || "";

export const navitasConfig = {
  mode: (rawMode === "live" && portalUrl ? "live" : "demo") as NavitasMode,
  portalUrl,
  embedUrl,
  /** True when live mode was requested but the official URL is still missing. */
  misconfigured: rawMode === "live" && !portalUrl,
};
