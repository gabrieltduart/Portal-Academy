import type { PortalAppearance } from "@/types/portalAppearance";

export const PORTAL_APPEARANCE_KEY = ["portal", "public-appearance"] as const;
export const PORTAL_LOGO_BUCKET = "portal-background-logos";
export const MAX_LOGO_BYTES = 2 * 1024 * 1024;
export const LOGO_MIME_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;
export const DEFAULT_PORTAL_APPEARANCE: PortalAppearance = { logo_path: null, opacity_percent: 8, size_percent: 65, revision: 0 };
