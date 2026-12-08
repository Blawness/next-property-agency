"use client"

import dynamic from "next/dynamic"
import { usePathname } from "next/navigation"

// Dynamic for the same reason as ConditionalNavbar: /links skips its code.
const Footer = dynamic(() => import("@/components/Footer"))

export default function ConditionalFooter() {
  const pathname = usePathname()
  if (pathname.startsWith("/admin") || pathname.startsWith("/links")) return null
  return <Footer />
}
