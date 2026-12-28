import logoHubFullBlack from "./assets/logo-hub-full-black.png";
import logoHubFull from "./assets/logo-hub-full.png";
import logoHubTextBlack from "./assets/logo-hub-text-black.png";
import logoHubText from "./assets/logo-hub-text.png";
import logoFullBlack from "./assets/logo-full-black.png";
import logoFull from "./assets/logo-full.png";
import logoIconBlack from "./assets/logo-icon-black.png";
import logoIcon from "./assets/logo-icon.png";
import logoTextBlack from "./assets/logo-text-black.png";
import logoText from "./assets/logo-text.png";

export type BrandLogoBrand = "mooncellar" | "mooncellarhub";
export type BrandLogoVariant = "text" | "icon" | "full";
export type BrandLogoTone = "light" | "dark";

const SOURCES: Record<BrandLogoBrand, Record<BrandLogoVariant, Record<BrandLogoTone, string>>> = {
  mooncellar: {
    text: { light: logoText, dark: logoTextBlack },
    icon: { light: logoIcon, dark: logoIconBlack },
    full: { light: logoFull, dark: logoFullBlack },
  },
  mooncellarhub: {
    text: { light: logoHubText, dark: logoHubTextBlack },
    icon: { light: logoIcon, dark: logoIconBlack },
    full: { light: logoHubFull, dark: logoHubFullBlack },
  },
};

const DEFAULT_ALT: Record<BrandLogoBrand, string> = {
  mooncellar: "MoonCellar",
  mooncellarhub: "MoonCellarHub",
};

/**
 * Official MoonCellar brand mark (see docs/branding.md):
 * - `brand` — product logo family (`mooncellar` | `mooncellarhub`)
 * - `text` — headers and navigation bars (never paired with "MoonCellar" typed next to it)
 * - `icon` — small square slots (app icon, toast mark, avatar placeholder)
 * - `full` — hero or splash banners
 */
export function BrandLogo({
  brand = "mooncellar",
  variant = "text",
  tone = "light",
  className = "",
  alt,
}: {
  brand?: BrandLogoBrand;
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={SOURCES[brand][variant][tone]}
      alt={alt ?? DEFAULT_ALT[brand]}
      draggable={false}
      className={`mc-brand-logo mc-brand-logo--${variant} ${className}`.trim()}
    />
  );
}

export { logoFull, logoHubFull, logoHubText, logoIcon, logoText };
