"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { PlusCircle, FlaskConical } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const navItems = [
  { href: "/create", label: "Create Card", icon: PlusCircle },
]

export function Sidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile toggle */}
      <button
        className="fixed top-4 left-4 z-30 flex size-9 items-center justify-center rounded-lg bg-[var(--dental-navy)] text-white shadow-md lg:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-20 flex w-60 flex-col bg-[var(--dental-navy)] text-white transition-transform duration-200 lg:static lg:translate-x-0 lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="size-9 rounded-md bg-[var(--dental-teal)] flex items-center justify-center shrink-0">
            <FlaskConical className="size-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="truncate font-semibold text-sm leading-tight">Grace Dental Lab</div>
            <div className="text-white/50 text-xs mt-0.5">Dental Laboratory</div>
          </div>
        </div>

        {/* Portal badge */}
        <div className="mx-4 mt-3 rounded-md bg-teal-500/15 border border-teal-400/20 px-3 py-1.5 text-xs text-teal-300 text-center font-medium">
          Grace Dental Lab System
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--dental-teal)] text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="size-4 shrink-0" />
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-white/10 text-xs text-white/30">
          Grace Dental Lab Card Generator
        </div>
      </aside>
    </>
  )
}
