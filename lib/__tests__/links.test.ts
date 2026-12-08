import { LINKS, isLinkSource, withUtm } from "@/lib/links"

describe("withUtm", () => {
  it("tags an internal path", () => {
    expect(withUtm("/properti", "ig")).toBe("/properti?utm_source=ig&utm_medium=bio")
  })

  it("keeps an existing query's encoding (wa.me text)", () => {
    const wa = "https://wa.me/6285111365256?text=Halo%20TRIHUNI"
    expect(withUtm(wa, "tiktok")).toBe(`${wa}&utm_source=tiktok&utm_medium=bio`)
  })

  it("keeps a hash after the query", () => {
    expect(withUtm("/#contact", "fb")).toBe("/?utm_source=fb&utm_medium=bio#contact")
  })
})

describe("link sources", () => {
  it("accepts every configured source and the default", () => {
    for (const s of [...LINKS.sources, LINKS.defaultSource]) expect(isLinkSource(s)).toBe(true)
  })

  it("rejects anything that would need escaping or is too long", () => {
    for (const s of ["", "IG", "ig&x=1", "a b", "x".repeat(33)]) expect(isLinkSource(s)).toBe(false)
  })
})
