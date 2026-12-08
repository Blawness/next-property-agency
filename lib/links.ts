/**
 * The /links page — TRIHUNI's own link-in-bio, in place of Linktree. Every
 * link and line of copy on it lives here; edit this file, not the page.
 */
import { BRAND } from "@/lib/brand"
import { buildAgentWhatsAppLink } from "@/lib/whatsapp"

// Office WhatsApp, from the Trihuni design system's ContactCard and the IG
// profile setup. Separate from BRAND.contact.whatsapp, which switches on the
// office fallback on every listing card.
const WHATSAPP = "6285111365256"

export const LINKS = {
  title: "Links",
  tagline: "Rumah, apartemen, tanah, dan ruko — dijual dan disewakan di seluruh Indonesia.",
  // Short forms of BRAND.contact.address / hours, for the chips under the tagline.
  location: "Jakarta Pusat",
  hours: "Sen–Jum 09.00–18.00",

  // The link cards, top to bottom. `icon` names a key of LINK_ICONS in
  // components/links/LinksPage.tsx; `primary` fills the card in terracotta.
  buttons: [
    {
      title: "Chat WhatsApp",
      note: "Tanya properti langsung ke tim kami",
      href: buildAgentWhatsAppLink({ agentName: BRAND.name, phone: WHATSAPP }) ?? "",
      icon: "whatsapp",
      primary: true,
    },
    { title: "Lihat Katalog Properti", note: "Rumah, apartemen, tanah, dan ruko", href: "/properti", icon: "catalog", primary: false },
    { title: "Kunjungi trihuni.id", note: "Halaman utama TRIHUNI", href: "/", icon: "home", primary: false },
  ],

  featuredHeading: "Listing terbaru",
  featuredSeeAll: "Lihat semua properti",
  featuredCount: 3,

  socialHeading: "Ikuti kami",
  // An empty href hides the account — fill it once the account exists.
  social: [
    { id: "instagram", name: "Instagram", handle: "@trihuni.id", href: "https://www.instagram.com/trihuni.id/" },
    { id: "tiktok", name: "TikTok", handle: "", href: "" },
    { id: "threads", name: "Threads", handle: "", href: "" },
    { id: "facebook", name: "Facebook", handle: "", href: "" },
  ],

  // Each source is a static link, prerendered at build: trihuni.id/links/<source>.
  // Put that link in the platform's bio; its clicks carry utm_source=<source>.
  // Add a source here to get a new link — no other change needed.
  sources: ["ig", "tiktok", "threads", "fb"],
  defaultSource: "linkbio",
  utmMedium: "bio",
} as const

export type SocialId = (typeof LINKS.social)[number]["id"]
export type LinkIcon = (typeof LINKS.buttons)[number]["icon"]

/** A source as it may appear in a URL: short, lowercase, nothing to escape. */
export function isLinkSource(raw: string): boolean {
  return /^[a-z0-9-]{1,32}$/.test(raw)
}

/**
 * Adds utm_source / utm_medium to a link. Appended as text rather than through
 * URLSearchParams so an existing query (a wa.me `text=`) keeps its encoding.
 */
export function withUtm(href: string, source: string): string {
  const [base, hash] = href.split("#", 2)
  const sep = base.includes("?") ? "&" : "?"
  const tagged = `${base}${sep}utm_source=${encodeURIComponent(source)}&utm_medium=${LINKS.utmMedium}`
  return hash === undefined ? tagged : `${tagged}#${hash}`
}
