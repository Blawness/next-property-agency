import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import BrandMark from "@/components/BrandMark"
import { BRAND } from "@/lib/brand"
import { LINKS } from "@/lib/links"

export const alt = `${BRAND.name} — ${LINKS.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Colours are the tokens in app/globals.css; ImageResponse cannot read CSS variables.
const ACCENT = "#4A2E1C"
const ACCENT_FG = "#F5EFE9"
const GOLD = "#D6A76A"
const ARCHES = 8

export default async function Image() {
  const font = (w: number) => readFile(join(process.cwd(), `assets/fonts/PlusJakartaSans-${w}.ttf`))
  const [medium, bold] = await Promise.all([font(500), font(700)])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: ACCENT,
          color: ACCENT_FG,
          fontFamily: "Jakarta",
        }}
      >
        <div style={{ display: "flex", marginTop: 110 }}>
          <BrandMark size="xl" inverted />
        </div>
        <div style={{ marginTop: 40, fontSize: 34, fontWeight: 500, maxWidth: 820, textAlign: "center", opacity: 0.85 }}>
          {LINKS.tagline}
        </div>
        <div style={{ marginTop: 28, fontSize: 30, fontWeight: 700, color: GOLD }}>trihuni.id</div>
        <div style={{ display: "flex", width: "100%", marginTop: "auto", height: 90, overflow: "hidden" }}>
          {Array.from({ length: ARCHES }, (_, i) => (
            <div
              key={i}
              style={{
                width: 150,
                height: 165,
                flexShrink: 0,
                borderRadius: "75px 75px 0 0",
                background: GOLD,
                opacity: i % 2 ? 0.55 : 1,
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Jakarta", data: medium, weight: 500, style: "normal" },
        { name: "Jakarta", data: bold, weight: 700, style: "normal" },
      ],
    },
  )
}
