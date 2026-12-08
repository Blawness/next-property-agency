import Link from "next/link"
import { ArrowRight, ChevronRight, Clock, Globe, LayoutGrid, MapPin, MessageCircle } from "lucide-react"
import { db } from "@/db"
import { properties } from "@/db/schema"
import BrandMark from "@/components/BrandMark"
import PropertyCard from "@/components/PropertyCard"
import { CATALOG_ORDER_BY, catalogConditions, parseCatalogFilters } from "@/lib/catalog-query"
import { getPropertiesWithImagesBatch } from "@/lib/db-helpers"
import { BRAND } from "@/lib/brand"
import { LINKS, withUtm, type LinkIcon, type SocialId } from "@/lib/links"
import { cn } from "@/lib/utils"

// Simple Icons paths (24x24) — lucide carries no brand marks.
const SOCIAL_ICONS: Record<SocialId, string> = {
  instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  tiktok:
    "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  threads:
    "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z",
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
}

const LINK_ICONS: Record<LinkIcon, typeof Globe> = {
  whatsapp: MessageCircle,
  catalog: LayoutGrid,
  home: Globe,
}

const ARCHES = 6

/** The newest visible listings — no `featured` column exists, so newest stands in. */
function featuredListings() {
  return getPropertiesWithImagesBatch(
    db
      .select()
      .from(properties)
      .where(catalogConditions(parseCatalogFilters({})))
      .orderBy(...CATALOG_ORDER_BY.terbaru)
      .limit(LINKS.featuredCount),
  )
}

const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-muted"

/** TRIHUNI's link-in-bio. `source` becomes utm_source on every link. */
export default async function LinksPage({ source }: { source: string }) {
  const listings = await featuredListings()
  const buttons = LINKS.buttons.filter((b) => b.href)
  const socials = LINKS.social.filter((s) => s.href)
  const utm = (href: string) => withUtm(href, source)

  return (
    <div className="min-h-dvh bg-muted pb-12 sm:pt-8">
      <div className="mx-auto max-w-md">
        {/* The big curved bottom-left corner echoes the homepage hero. */}
        <header className="overflow-hidden rounded-bl-[3rem] bg-accent px-6 pt-12 text-center text-accent-foreground sm:rounded-t-3xl">
          <Link href={utm("/")} className="inline-flex rounded-md outline-none focus-visible:ring-2 focus-visible:ring-gold">
            <BrandMark size="lg" inverted />
          </Link>
          <h1 className="mx-auto mt-4 max-w-[19rem] text-[15px] font-medium leading-relaxed text-accent-foreground/85">
            {LINKS.tagline}
          </h1>
          <ul className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-medium">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-accent-foreground/10 px-3 py-1.5">
              <MapPin className="size-3.5 text-gold" aria-hidden />
              {LINKS.location}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full bg-accent-foreground/10 px-3 py-1.5">
              <Clock className="size-3.5 text-gold" aria-hidden />
              {LINKS.hours}
            </li>
          </ul>
          {/* The brand's arch row, bleeding off the foot of the block (design system "Arches", sand tone). */}
          <div aria-hidden className="-mx-6 mt-8 h-10 overflow-hidden">
            <div className="grid" style={{ gridTemplateColumns: `repeat(${ARCHES}, 1fr)` }}>
              {Array.from({ length: ARCHES }, (_, i) => (
                <span key={i} className="aspect-[1/1.1] rounded-t-full bg-gold even:bg-gold/55" />
              ))}
            </div>
          </div>
        </header>

        <nav aria-label="Tautan utama" className="mt-6 flex flex-col gap-3 px-4">
          {buttons.map((b) => {
            const Icon = LINK_ICONS[b.icon]
            const external = !b.href.startsWith("/")
            const className = cn(
              "group flex items-center gap-4 rounded-2xl p-3 pr-4 shadow-sm transition-colors",
              FOCUS,
              b.primary
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-card text-foreground ring-1 ring-transparent hover:ring-primary/40",
            )
            const body = (
              <>
                <span
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-xl",
                    b.primary ? "bg-primary-foreground/15" : "bg-muted text-primary",
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-tight">{b.title}</span>
                  <span className={cn("mt-1 block text-[13px] leading-snug", !b.primary && "text-muted-foreground")}>
                    {b.note}
                  </span>
                </span>
                <ChevronRight className="size-5 shrink-0 opacity-60 transition-[translate] group-hover:translate-x-0.5" aria-hidden />
              </>
            )
            return external ? (
              <a key={b.title} href={utm(b.href)} target="_blank" rel="noopener noreferrer" className={className}>
                {body}
              </a>
            ) : (
              <Link key={b.title} href={utm(b.href)} className={className}>
                {body}
              </Link>
            )
          })}
        </nav>

        {listings.length > 0 && (
          <section aria-labelledby="links-featured" className="mt-10">
            <h2 id="links-featured" className="px-4 text-base font-bold text-accent">
              {LINKS.featuredHeading}
            </h2>
            {/* Native scroll-snap row: a few cards need no carousel script. The
                closing tile keeps a lone listing from leaving the row half empty. */}
            <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {listings.map((p, i) => (
                <div key={p.id} className="shrink-0 snap-start rounded-2xl bg-card p-2 shadow-sm">
                  <PropertyCard property={p} variant="rail" href={utm(`/properti/${p.id}`)} eager={i === 0} />
                </div>
              ))}
              <Link
                href={utm("/properti")}
                className={cn(
                  "flex w-36 shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-2xl bg-accent p-4 text-center text-sm font-semibold text-accent-foreground shadow-sm",
                  FOCUS,
                )}
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-gold text-accent">
                  <ArrowRight className="size-5" aria-hidden />
                </span>
                {LINKS.featuredSeeAll}
              </Link>
            </div>
          </section>
        )}

        {socials.length > 0 && (
          <section aria-labelledby="links-social" className="mt-10 px-4 text-center">
            <h2 id="links-social" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {LINKS.socialHeading}
            </h2>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={utm(s.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-full bg-card pl-3 pr-4 text-sm font-semibold text-accent shadow-sm ring-1 ring-transparent transition-colors hover:ring-primary/40",
                      FOCUS,
                    )}
                  >
                    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                      <path d={SOCIAL_ICONS[s.id]} />
                    </svg>
                    {s.name}
                    {s.handle && <span className="font-normal text-muted-foreground">{s.handle}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="mt-12 px-4 text-center text-xs text-muted-foreground">
          <BrandMark size="sm" className="mx-auto opacity-70" />
          <p className="mt-3">
            © {new Date().getFullYear()} {BRAND.name} ·{" "}
            <a href={`mailto:${BRAND.contact.email}`} className="hover:text-primary">
              {BRAND.contact.email}
            </a>
          </p>
        </footer>
      </div>
    </div>
  )
}
