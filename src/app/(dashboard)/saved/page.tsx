"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Search, Download, Printer, Eye, Trash2, Plus, Loader2, X, AlertCircle } from "lucide-react"
import Link from "next/link"
import { deleteCard, loadCards } from "@/lib/store"
import type { CardRecord } from "@/lib/types"
import { CARD_HEIGHT, CARD_WIDTH, WarrantyCardContent, WarrantyCardPreview } from "@/components/warranty/warranty-card"
import { cn } from "@/lib/utils"

export default function SavedPage() {
  const [cards, setCards] = useState<CardRecord[]>([])
  const [query, setQuery] = useState("")
  const [viewing, setViewing] = useState<CardRecord | null>(null)
  const [downloading, setDownloading] = useState<string | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)
  const exportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setCards(loadCards())
  }, [])

  const filtered = cards.filter((c) => {
    if (!query) return true
    const q = query.toLowerCase()
    return (
      c.patientName.toLowerCase().includes(q) ||
      c.doctorName.toLowerCase().includes(q) ||
      c.cardNumber.toLowerCase().includes(q)
    )
  })

  const handleDelete = (id: string) => {
    if (!confirm("Delete this card? This cannot be undone.")) return
    deleteCard(id)
    setCards(loadCards())
    if (viewing?.id === id) setViewing(null)
  }

  const handleDownload = useCallback(
    async (card: CardRecord) => {
      setViewing(card)
      setDownloading(card.id)
      setDownloadError(null)
      // Wait for modal to mount
      await new Promise((r) => setTimeout(r, 100))
      try {
        await document.fonts.ready
        const { toPng } = await import("html-to-image")
        if (!exportRef.current) throw new Error("Export element not found")
        const dataUrl = await toPng(exportRef.current, {
          pixelRatio: 1,
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          style: { borderRadius: "0", border: "none" },
        })
        const safeName =
          card.patientName
            .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
            .trim() || "patient"
        const link = document.createElement("a")
        link.download = `${safeName}.png`
        link.href = dataUrl
        link.click()
      } catch {
        setDownloadError("Download failed. Please try again.")
      } finally {
        setDownloading(null)
      }
    },
    []
  )

  const handlePrint = (card: CardRecord) => {
    setViewing(card)
    setTimeout(() => window.print(), 200)
  }

  return (
    <div className="p-6 lg:p-8 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="mb-6 pl-10 lg:pl-0 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-[var(--dental-navy)] tracking-tight">Saved Cards</h1>
          <p className="text-sm text-slate-500 mt-1">{cards.length} card{cards.length !== 1 ? "s" : ""} saved in system.</p>
        </div>
        <Link
          href="/create"
          className="flex items-center gap-2 rounded-lg bg-[var(--dental-navy)] text-white px-4 py-2.5 text-sm font-semibold hover:bg-[var(--dental-navy-dark)] transition-colors"
        >
          <Plus className="size-4" />
          Create Card
        </Link>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
        <input
          type="search"
          placeholder="Search by patient, doctor, or card number…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[var(--dental-teal)] focus:border-[var(--dental-teal)] hover:border-slate-400 transition-colors"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            aria-label="Clear search"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* Empty state */}
      {cards.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="size-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <Plus className="size-8 text-slate-400" />
          </div>
          <h2 className="text-lg font-semibold text-slate-700 mb-1">No cards yet</h2>
          <p className="text-sm text-slate-500 mb-6 max-w-xs">
            Create your first warranty card to see it here.
          </p>
          <Link
            href="/create"
            className="flex items-center gap-2 rounded-lg bg-[var(--dental-teal)] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[var(--dental-teal-dark)] transition-colors"
          >
            <Plus className="size-4" /> Create First Card
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-slate-500 text-sm">No cards match &ldquo;{query}&rdquo;</p>
          <button onClick={() => setQuery("")} className="mt-2 text-sm text-[var(--dental-teal)] hover:underline">
            Clear search
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((card) => (
            <CardRow
              key={card.id}
              card={card}
              isDownloading={downloading === card.id}
              onView={() => setViewing(card)}
              onDownload={() => handleDownload(card)}
              onPrint={() => handlePrint(card)}
              onDelete={() => handleDelete(card.id)}
            />
          ))}
        </div>
      )}

      {/* View/download modal */}
      {viewing && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => e.target === e.currentTarget && setViewing(null)}
        >
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[860px] overflow-hidden">
            {/* Close */}
            <button
              onClick={() => setViewing(null)}
              className="absolute top-3 right-3 z-10 size-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="size-4 text-slate-700" />
            </button>

            {/* Card preview (scaled to fit modal) */}
            <div>
              <WarrantyCardPreview
                form={{
                  cardNumber: viewing.cardNumber,
                  doctorName: viewing.doctorName,
                  patientName: viewing.patientName,
                  issueDate: viewing.issueDate,
                  selectedTeeth: viewing.selectedTeeth,
                  material: viewing.material,
                  warrantyYears: viewing.warrantyYears,
                  cardColor: viewing.cardColor ?? "blue",
                }}
                labSettings={{
                  labName: viewing.labNameSnapshot,
                  labLogo: viewing.labLogoSnapshot,
                }}
                cardNumber={viewing.cardNumber}
              />
            </div>

            {/* Hidden full-size 1011×639 card for crisp PNG export */}
            <div
              aria-hidden
              style={{
                position: "fixed",
                left: -9999,
                top: 0,
                width: CARD_WIDTH,
                height: CARD_HEIGHT,
                overflow: "hidden",
                pointerEvents: "none",
              }}
            >
              <WarrantyCardContent
                ref={exportRef}
                form={{
                  cardNumber: viewing.cardNumber,
                  doctorName: viewing.doctorName,
                  patientName: viewing.patientName,
                  issueDate: viewing.issueDate,
                  selectedTeeth: viewing.selectedTeeth,
                  material: viewing.material,
                  warrantyYears: viewing.warrantyYears,
                  cardColor: viewing.cardColor ?? "blue",
                }}
                labSettings={{
                  labName: viewing.labNameSnapshot,
                  labLogo: viewing.labLogoSnapshot,
                }}
                cardNumber={viewing.cardNumber}
              />
            </div>

            {/* Modal actions */}
            <div className="flex items-center justify-between gap-3 p-4 border-t border-slate-200 bg-slate-50 flex-wrap">
              <div className="text-sm font-mono text-slate-600 font-semibold">{viewing.cardNumber}</div>
              {downloadError && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="size-3" /> {downloadError}
                </p>
              )}
              <div className="flex gap-2">
                <button
                  onClick={() => handleDownload(viewing)}
                  disabled={!!downloading}
                  className="flex items-center gap-2 rounded-lg bg-[var(--dental-teal)] text-white px-4 py-2 text-sm font-semibold hover:bg-[var(--dental-teal-dark)] transition-colors disabled:opacity-50"
                >
                  {downloading ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                  Download PNG
                </button>
                <button
                  onClick={() => handlePrint(viewing)}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white text-slate-700 px-4 py-2 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  <Printer className="size-4" /> Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print-only CR80 PVC card (85.6 × 54 mm) */}
      {viewing && (
        <div className="print-card hidden print:block">
          <div className="print-card-inner">
            <WarrantyCardContent
              form={{
                cardNumber: viewing.cardNumber,
                doctorName: viewing.doctorName,
                patientName: viewing.patientName,
                issueDate: viewing.issueDate,
                selectedTeeth: viewing.selectedTeeth,
                material: viewing.material,
                warrantyYears: viewing.warrantyYears,
                cardColor: viewing.cardColor ?? "blue",
              }}
              labSettings={{
                labName: viewing.labNameSnapshot,
                labLogo: viewing.labLogoSnapshot,
              }}
              cardNumber={viewing.cardNumber}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function CardRow({
  card,
  isDownloading,
  onView,
  onDownload,
  onPrint,
  onDelete,
}: {
  card: CardRecord
  isDownloading: boolean
  onView: () => void
  onDownload: () => void
  onPrint: () => void
  onDelete: () => void
}) {
  const teethDisplay =
    card.selectedTeeth.length > 0
      ? [...card.selectedTeeth].sort((a, b) => a - b).slice(0, 8).join(", ") +
        (card.selectedTeeth.length > 8 ? ` +${card.selectedTeeth.length - 8}` : "")
      : "—"

  const dateDisplay = card.issueDate
    ? new Date(card.issueDate + "T00:00:00").toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—"

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex items-start gap-4 p-4 flex-wrap sm:flex-nowrap">
        {/* Warranty badge */}
        <div className="size-12 rounded-xl bg-[var(--dental-teal)] flex flex-col items-center justify-center shrink-0">
          <span className="text-white font-bold text-sm leading-none">{card.warrantyYears}</span>
          <span className="text-white/80 text-[9px] font-semibold uppercase">yr</span>
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h3 className="font-semibold text-[var(--dental-navy)] text-sm truncate">{card.patientName}</h3>
              <p className="text-xs text-slate-500 mt-0.5">Dr. {card.doctorName}</p>
            </div>
            <span className="font-mono text-xs text-slate-500 bg-slate-100 rounded px-2 py-0.5 shrink-0">
              {card.cardNumber}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-slate-600">
            <span><span className="text-slate-400">Teeth:</span> {teethDisplay}</span>
            <span><span className="text-slate-400">Material:</span> {card.material}</span>
            <span><span className="text-slate-400">Date:</span> {dateDisplay}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <IconBtn onClick={onView} label="View card" title="View">
            <Eye className="size-4" />
          </IconBtn>
          <IconBtn onClick={onDownload} label="Download PNG" title="Download" disabled={isDownloading}>
            {isDownloading ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
          </IconBtn>
          <IconBtn onClick={onPrint} label="Print card" title="Print">
            <Printer className="size-4" />
          </IconBtn>
          <IconBtn onClick={onDelete} label="Delete card" title="Delete" danger>
            <Trash2 className="size-4" />
          </IconBtn>
        </div>
      </div>
    </div>
  )
}

function IconBtn({
  onClick,
  label,
  title,
  disabled,
  danger,
  children,
}: {
  onClick: () => void
  label: string
  title: string
  disabled?: boolean
  danger?: boolean
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={title}
      className={cn(
        "size-8 rounded-lg flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
        danger
          ? "text-slate-400 hover:text-red-600 hover:bg-red-50 focus-visible:ring-red-400"
          : "text-slate-500 hover:text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400",
        "disabled:opacity-50 disabled:pointer-events-none"
      )}
    >
      {children}
    </button>
  )
}
