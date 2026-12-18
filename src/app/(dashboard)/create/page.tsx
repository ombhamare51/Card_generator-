"use client"

import { useCallback, useRef, useState } from "react"
import { Download, Printer, RefreshCw, Plus, AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import { ToothChart } from "@/components/dental/tooth-chart"
import { CARD_HEIGHT, CARD_WIDTH, WARRANTY_BADGE_MAP, WarrantyCardContent, WarrantyCardPreview } from "@/components/warranty/warranty-card"
import { createCard, updateCardColor, updateCardWarranty, validateForm } from "@/lib/store"
import type { CardFormData, CardRecord } from "@/lib/types"
import { emptyFormData, MATERIALS, WARRANTY_OPTIONS, DEFAULT_LAB_SETTINGS } from "@/lib/types"
import { cn } from "@/lib/utils"

type PageState = "idle" | "submitting" | "saved"

export default function CreatePage() {
  const [form, setForm] = useState<CardFormData>(emptyFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [pageState, setPageState] = useState<PageState>("idle")
  const [savedCard, setSavedCard] = useState<CardRecord | null>(null)
  const labSettings = DEFAULT_LAB_SETTINGS
  const [exportError, setExportError] = useState<string | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)
  const exportRef = useRef<HTMLDivElement>(null)

  const toggleTooth = useCallback((n: number) => {
    setForm((f) => ({
      ...f,
      selectedTeeth: f.selectedTeeth.includes(n)
        ? f.selectedTeeth.filter((t) => t !== n)
        : [...f.selectedTeeth, n],
    }))
    setErrors((e) => ({ ...e, selectedTeeth: undefined as unknown as string }))
  }, [])

  const clearTeeth = useCallback(() => {
    setForm((f) => ({ ...f, selectedTeeth: [] }))
  }, [])

  const handleReset = () => {
    setForm(emptyFormData())
    setErrors({})
    setPageState("idle")
    setSavedCard(null)
    setExportError(null)
  }

  const handleSave = async () => {
    const errs = validateForm(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      const firstKey = Object.keys(errs)[0]
      const el = document.getElementById(`field-${firstKey}`)
      el?.scrollIntoView({ behavior: "smooth", block: "center" })
      return
    }
    setPageState("submitting")
    try {
      await new Promise((r) => setTimeout(r, 300)) // brief visual delay
      const card = createCard(form, labSettings)
      setSavedCard(card)
      setPageState("saved")
    } catch {
      setPageState("idle")
      setErrors({ form: "Failed to save. Please try again." })
    }
  }

  const handleDownload = async () => {
    if (!exportRef.current) return
    setIsDownloading(true)
    setExportError(null)
    try {
      await document.fonts.ready
      const { toPng } = await import("html-to-image")
      const dataUrl = await toPng(exportRef.current, {
        pixelRatio: 1,
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        style: { borderRadius: "0", border: "none" },
      })
      const safeName =
        (savedCard?.patientName ?? form.patientName ?? "patient")
          .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
          .trim() || "patient"
      const link = document.createElement("a")
      link.download = `${safeName}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      setExportError("Download failed. Please try again.")
      console.error(err)
    } finally {
      setIsDownloading(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const cardData = savedCard
    ? {
        cardNumber: savedCard.cardNumber,
        doctorName: savedCard.doctorName,
        patientName: savedCard.patientName,
        issueDate: savedCard.issueDate,
        selectedTeeth: savedCard.selectedTeeth,
        material: savedCard.material,
        warrantyYears: savedCard.warrantyYears,
        cardColor: savedCard.cardColor ?? "blue",
      }
    : form

  const cardLabSettings = savedCard
    ? { labName: savedCard.labNameSnapshot, labLogo: savedCard.labLogoSnapshot }
    : labSettings

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Page header */}
      <div className="mb-6 pl-10 lg:pl-0">
        <h1 className="text-2xl font-bold text-[var(--dental-navy)] tracking-tight">
          Create Warranty Card
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Enter case details and generate an official Grace Dental Lab warranty card.
        </p>
      </div>

      {/* Two-column layout */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* ── LEFT: Form ── */}
        <div className="flex-1 min-w-0 space-y-5">

          {/* Section 1: Doctor & Patient */}
          <FormSection title="Doctor & Patient Details" step={1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                id="field-cardNumber"
                label="IW No"
                required
                error={errors.cardNumber}
              >
                <input
                  id="field-cardNumber"
                  type="text"
                  placeholder="e.g. IW-1001"
                  value={form.cardNumber}
                  disabled={pageState === "saved"}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, cardNumber: e.target.value }))
                    setErrors((er) => ({ ...er, cardNumber: "" }))
                  }}
                  className={inputCls(!!errors.cardNumber)}
                />
              </Field>
              <Field
                id="field-issueDate"
                label="Issue Date"
                required
                error={errors.issueDate}
              >
                <input
                  id="field-issueDate"
                  type="date"
                  value={form.issueDate}
                  disabled={pageState === "saved"}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, issueDate: e.target.value }))
                    setErrors((er) => ({ ...er, issueDate: "" }))
                  }}
                  className={inputCls(!!errors.issueDate)}
                />
              </Field>
              <Field
                id="field-doctorName"
                label="Doctor's Name"
                required
                error={errors.doctorName}
              >
                <input
                  id="field-doctorName"
                  type="text"
                  placeholder="e.g. Dr. Sarah Johnson"
                  value={form.doctorName}
                  disabled={pageState === "saved"}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, doctorName: e.target.value }))
                    setErrors((er) => ({ ...er, doctorName: "" }))
                  }}
                  className={inputCls(!!errors.doctorName)}
                />
              </Field>
              <Field
                id="field-patientName"
                label="Patient's Name"
                required
                error={errors.patientName}
              >
                <input
                  id="field-patientName"
                  type="text"
                  placeholder="e.g. Michael Thompson"
                  value={form.patientName}
                  disabled={pageState === "saved"}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, patientName: e.target.value }))
                    setErrors((er) => ({ ...er, patientName: "" }))
                  }}
                  className={inputCls(!!errors.patientName)}
                />
              </Field>
            </div>
          </FormSection>

          {/* Section 2: Tooth Chart */}
          <FormSection
            title="Select Tooth Numbers"
            step={2}
            helper="Click the teeth included in this restoration."
            error={errors.selectedTeeth}
          >
            <ToothChart
              selectedTeeth={form.selectedTeeth}
              onToggle={pageState === "saved" ? () => {} : toggleTooth}
              onClear={pageState === "saved" ? () => {} : clearTeeth}
            />
          </FormSection>

          {/* Section 3: Material */}
          <FormSection
            title="Select Material"
            step={3}
            error={errors.material}
          >
            <div id="field-material">
              <select
                value={form.material}
                disabled={pageState === "saved"}
                onChange={(e) => {
                  setForm((f) => ({ ...f, material: e.target.value }))
                  setErrors((er) => ({ ...er, material: "" }))
                }}
                className={inputCls(!!errors.material)}
              >
                <option value="">Select a material…</option>
                {MATERIALS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>
          </FormSection>

          {/* Section 4: Warranty */}
          <FormSection
            title="Select Warranty Period"
            step={4}
            helper="The selected material and warranty apply to all selected teeth."
            error={errors.warrantyYears}
          >
            <div id="field-warrantyYears" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {WARRANTY_OPTIONS.map((yr) => {
                const activeYears = savedCard ? savedCard.warrantyYears : form.warrantyYears
                const selected = activeYears === yr
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setForm((f) => ({ ...f, warrantyYears: yr }))
                      setErrors((er) => ({ ...er, warrantyYears: "" }))
                      if (savedCard) {
                        updateCardWarranty(savedCard.id, yr)
                        setSavedCard({ ...savedCard, warrantyYears: yr })
                      }
                    }}
                    className={cn(
                      "rounded-xl border-2 py-3 px-2 flex flex-col items-center gap-1.5 font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dental-teal)] focus-visible:ring-offset-1 cursor-pointer",
                      selected
                        ? "border-[var(--dental-teal)] bg-teal-50 text-[var(--dental-teal)] shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/40"
                    )}
                  >
                    <img
                      src={WARRANTY_BADGE_MAP[yr]}
                      alt={`${yr}-Year Warranty`}
                      className="size-16 object-contain"
                    />
                    <span className="text-xs font-semibold uppercase tracking-wide">{yr} Years</span>
                  </button>
                )
              })}
            </div>
          </FormSection>

          {/* Section 5: Card Color */}
          <FormSection
            title="Select Card Color"
            step={5}
            helper="Choose the color theme for the warranty card."
          >
            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  { id: "blue", label: "Royal Blue", swatch: "#0f4eb3" },
                  { id: "red", label: "Crimson Red", swatch: "#b91c1c" },
                ] as const
              ).map((opt) => {
                const activeColor = (savedCard ? savedCard.cardColor : form.cardColor) ?? "blue"
                const selected = activeColor === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setForm((f) => ({ ...f, cardColor: opt.id }))
                      if (savedCard) {
                        updateCardColor(savedCard.id, opt.id)
                        setSavedCard({ ...savedCard, cardColor: opt.id })
                      }
                    }}
                    className={cn(
                      "rounded-xl border-2 px-4 py-3.5 flex items-center gap-3 font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dental-teal)] focus-visible:ring-offset-1 cursor-pointer",
                      selected
                        ? "border-[var(--dental-teal)] bg-teal-50 text-slate-900"
                        : "border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:bg-teal-50/40"
                    )}
                  >
                    <span
                      className="size-6 rounded-full shrink-0 border border-black/15 shadow-inner"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span className="text-sm">{opt.label}</span>
                  </button>
                )
              })}
            </div>
          </FormSection>

          {/* Form-level error */}
          {errors.form && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 border border-red-200">
              <AlertCircle className="size-4 shrink-0" />
              {errors.form}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            {pageState === "saved" ? (
              <>
                {/* Success message */}
                <div className="w-full flex items-center gap-2 text-sm text-teal-700 bg-teal-50 rounded-lg px-4 py-3 border border-teal-200 mb-2">
                  <CheckCircle2 className="size-4 shrink-0" />
                  Card saved as <span className="font-mono font-semibold">{savedCard?.cardNumber}</span>
                </div>

                {exportError && (
                  <div className="w-full flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-4 py-3 border border-red-200">
                    <AlertCircle className="size-4 shrink-0" />
                    {exportError}
                    <button onClick={handleDownload} className="ml-auto underline hover:no-underline text-xs">
                      Retry
                    </button>
                  </div>
                )}

                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="flex items-center gap-2 rounded-lg bg-[var(--dental-teal)] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[var(--dental-teal-dark)] transition-colors disabled:opacity-50"
                >
                  {isDownloading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Download className="size-4" />
                  )}
                  Download PNG
                </button>

                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white text-slate-700 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  <Printer className="size-4" />
                  Print Card
                </button>

                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white text-slate-700 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  <Plus className="size-4" />
                  Create Another Card
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  disabled={pageState === "submitting"}
                  className="flex items-center gap-2 rounded-lg bg-[var(--dental-navy)] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[var(--dental-navy-dark)] transition-colors disabled:opacity-50"
                >
                  {pageState === "submitting" ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <CheckCircle2 className="size-4" />
                  )}
                  {pageState === "submitting" ? "Saving…" : "Save & Generate Card"}
                </button>

                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white text-slate-700 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  <RefreshCw className="size-4" />
                  Reset
                </button>
              </>
            )}
          </div>
        </div>

        {/* ── RIGHT: Sticky preview ── */}
        <div className="xl:w-[540px] xl:shrink-0">
          <div className="xl:sticky xl:top-8 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-700">Live Preview</h2>
              <span className="text-xs text-slate-400">CR80 PVC Card · 85.6 × 54 mm (1011 × 639 px)</span>
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <WarrantyCardPreview
                form={cardData}
                labSettings={cardLabSettings}
                cardNumber={cardData.cardNumber}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hidden export card (full 1011×639) */}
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
          form={cardData}
          labSettings={cardLabSettings}
          cardNumber={cardData.cardNumber}
        />
      </div>

      {/* Print-only CR80 PVC card (85.6 × 54 mm) */}
      <div className="print-card hidden print:block">
        <div className="print-card-inner">
          <WarrantyCardContent
            form={cardData}
            labSettings={cardLabSettings}
            cardNumber={cardData.cardNumber}
          />
        </div>
      </div>
    </div>
  )
}

/* ── Helper components ── */
function FormSection({
  title,
  step,
  helper,
  error,
  children,
}: {
  title: string
  step: number
  helper?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
      <div>
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-full bg-[var(--dental-navy)] text-white text-[10px] font-bold shrink-0">
            {step}
          </span>
          <h2 className="font-semibold text-[var(--dental-navy)] text-sm">{title}</h2>
        </div>
        {helper && <p className="text-xs text-slate-500 mt-1.5 ml-7">{helper}</p>}
        {error && (
          <p className="text-xs text-red-500 mt-1.5 ml-7 flex items-center gap-1">
            <AlertCircle className="size-3 shrink-0" /> {error}
          </p>
        )}
      </div>
      {children}
    </div>
  )
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5" id={id}>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <AlertCircle className="size-3 shrink-0" /> {error}
        </p>
      )}
    </div>
  )
}

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-800 transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-[var(--dental-teal)] focus:border-[var(--dental-teal)]",
    "disabled:bg-slate-50 disabled:cursor-not-allowed",
    hasError
      ? "border-red-300 focus:ring-red-300 focus:border-red-400"
      : "border-slate-300 hover:border-slate-400"
  )
}
