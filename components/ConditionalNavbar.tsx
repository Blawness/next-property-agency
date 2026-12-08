"use client"

import dynamic from "next/dynamic"
import { usePathname } from "next/navigation"

// Loaded through next/dynamic so a page without the bar (/links) never
// downloads its code — the dropdowns and sheet are most of the shared JS.
const Navbar = dynamic(() => import("@/components/Navbar"))

export default function ConditionalNavbar() {
  return usePathname().startsWith("/links") ? null : <Navbar />
}
