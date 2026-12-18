"use client"

import { forwardRef, useId, useEffect, useRef, useState } from "react"
import type { CardFormData, LabSettings } from "@/lib/types"

export const CARD_WIDTH = 1011
export const CARD_HEIGHT = 639

export const WARRANTY_BADGE_MAP: Record<number, string> = {
  5: "/Grace%20Dental%20Lab%205-Year%20Warranty%20Badge.png",
  10: "/Grace%20Dental%20Lab%2010-Year%20Warranty%20Badge.png",
  15: "/Grace%20Dental%20Lab%2015-Year%20Warranty%20Seal.png",
  20: "/Grace%20Dental%20Lab%2020-Year%20Warranty%20Seal.png",
}

const CARD_PALETTES = {
  blue: {
    grad: ["#08307a", "#0f4eb3", "#09368a"],
    ribbon: ["#1456c4", "#0a398f"],
    corner: ["#1558c7", "#082e75"],
    waveHighlight: "#1963d4",
    waveShadow: "#062259",
  },
  red: {
    grad: ["#7f1d1d", "#b91c1c", "#991b1b"],
    ribbon: ["#dc2626", "#991b1b"],
    corner: ["#dc2626", "#7f1d1d"],
    waveHighlight: "#ef4444",
    waveShadow: "#450a0a",
  },
} as const

interface WarrantyCardContentProps {
  form: CardFormData
  labSettings: LabSettings
  cardNumber?: string
}

export const WarrantyCardContent = forwardRef<HTMLDivElement, WarrantyCardContentProps>(
  function WarrantyCardContent({ form, labSettings, cardNumber }, ref) {
    const uid = useId().replace(/:/g, "x")
    const { doctorName, patientName, issueDate, selectedTeeth, material, warrantyYears, cardColor } = form
    const colorKey = cardColor ?? "blue"
    const palette = CARD_PALETTES[colorKey]

    const blueGradId = `blueGrad_${colorKey}_${uid}`
    const ribbonGradId = `ribbonGrad_${colorKey}_${uid}`
    const cornerGradId = `cornerGrad_${colorKey}_${uid}`
    const clipLeftId = `clipLeft_${uid}`
    const clipCornerId = `clipCorner_${uid}`

    const displayDate = issueDate
      ? (() => {
          const [y, m, d] = issueDate.split("-")
          return y && m && d ? `${d}/${m}/${y}` : issueDate
        })()
      : ""

    const labName = labSettings.labName || "Grace Dental Lab"
    const labWords = labName.toUpperCase().split(/\s+/)
    const labInitials = labWords.map((w) => w[0]).join("").slice(0, 3)
    const nameFontSize = labWords.some((w) => w.length > 9)
      ? 40
      : labWords.length > 3
      ? 46
      : 58

    // Smooth flowing mesh wave paths for top-left & bottom-right
    const topMeshLines = Array.from({ length: 14 }, (_, i) => {
      const o = i * 6.5
      return `M -20 ${24 + o * 0.6} C 85 ${-10 + o * 0.9}, 165 ${145 - o * 0.5}, 275 ${85 + o * 0.7} C 330 ${55 + o * 0.6}, 365 ${25 + o * 0.4}, 395 ${-15 + o * 0.5}`
    })

    const cornerMeshLines = Array.from({ length: 9 }, (_, i) => {
      const o = i * 6
      return `M ${910 + o * 0.8} 650 C ${940 + o * 0.5} 580, ${975 - o * 0.4} 540, 1025 ${515 + o}`
    })

    return (
      <div
        ref={ref}
        style={{
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          fontFamily: 'var(--font-jakarta), "Segoe UI", "Helvetica Neue", Arial, sans-serif',
          backgroundColor: "#ffffff",
          overflow: "hidden",
          position: "relative",
          boxSizing: "border-box",
        }}
      >
        {/* ── SVG background: swooping royal-blue panel + ribbon + silk waves ── */}
        <svg
          style={{ position: "absolute", top: 0, left: 0, width: CARD_WIDTH, height: CARD_HEIGHT }}
          viewBox={`0 0 ${CARD_WIDTH} ${CARD_HEIGHT}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={blueGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.grad[0]} />
              <stop offset="50%" stopColor={palette.grad[1]} />
              <stop offset="100%" stopColor={palette.grad[2]} />
            </linearGradient>
            <linearGradient id={ribbonGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={palette.ribbon[0]} />
              <stop offset="100%" stopColor={palette.ribbon[1]} />
            </linearGradient>
            <linearGradient id={cornerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.corner[0]} />
              <stop offset="100%" stopColor={palette.corner[1]} />
            </linearGradient>
            <clipPath id={clipLeftId}>
              <path d="M 0 0 L 376 0 C 370 250, 250 475, 0 564 Z" />
            </clipPath>
            <clipPath id={clipCornerId}>
              <path d="M 914 639 C 920 558, 956 508, 1011 490 L 1011 639 Z" />
            </clipPath>
          </defs>

          {/* Clean white base */}
          <rect x="0" y="0" width={CARD_WIDTH} height={CARD_HEIGHT} fill="#ffffff" />

          {/* Soft subtle silk-wave watermark across right side (no hard edges) */}
          <g opacity="0.055">
            <path
              d="M -20 640 C 260 520, 440 160, 660 190 C 800 210, 880 350, 1020 250 L 1020 650 L -20 650 Z"
              fill="#64748b"
            />
            <path
              d="M 120 650 C 380 510, 600 320, 820 370 C 915 392, 975 425, 1020 395 L 1020 650 Z"
              fill="#94a3b8"
            />
          </g>

          {/* Main swooping blue left panel */}
          <path d="M 0 0 L 376 0 C 370 250, 250 475, 0 564 Z" fill={`url(#${blueGradId})`} />

          {/* Soft tonal wave inside panel (extends cleanly to edges) */}
          <g clipPath={`url(#${clipLeftId})`}>
            <path
              d="M -30 340 C 120 280, 210 120, 390 150 L 390 600 L -30 600 Z"
              fill={palette.waveHighlight}
              opacity="0.28"
            />
            <path
              d="M -20 -10 C 130 95, 175 290, 20 580 L -20 580 Z"
              fill={palette.waveShadow}
              opacity="0.26"
            />
            {/* Delicate white mesh wave lines at top-left */}
            <g opacity="0.24">
              {topMeshLines.map((d, i) => (
                <path key={i} d={d} fill="none" stroke="#ffffff" strokeWidth="1.2" />
              ))}
            </g>
          </g>

          {/* Parallel outer blue ribbon stripe */}
          <path
            d="M 392 0 L 416 0 C 408 262, 276 492, 0 572 C 262 486, 384 258, 392 0 Z"
            fill={`url(#${ribbonGradId})`}
          />

          {/* Bottom-right blue corner wave accent */}
          <path
            d="M 914 639 C 920 558, 956 508, 1011 490 L 1011 639 Z"
            fill={`url(#${cornerGradId})`}
          />
          <g clipPath={`url(#${clipCornerId})`} opacity="0.25">
            {cornerMeshLines.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#ffffff" strokeWidth="1.1" />
            ))}
          </g>
        </svg>

        {/* ── Left panel: Lab Name ── */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 346,
            height: 540,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "40px 20px 40px 46px",
            boxSizing: "border-box",
          }}
        >
          {labSettings.labLogo && (
            <img
              src={labSettings.labLogo}
              alt=""
              style={{
                width: 64,
                height: 64,
                objectFit: "contain",
                display: "block",
                marginBottom: 16,
              }}
            />
          )}
          <div style={{ fontFamily: 'var(--font-cinzel), Georgia, serif' }}>
            {labWords.map((word, i) => (
              <div
                key={i}
                style={{
                  color: "#ffffff",
                  fontSize: nameFontSize,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "0.06em",
                  textShadow: "0 2px 8px rgba(0,0,0,0.28)",
                }}
              >
                {word}
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom-left: *T&C apply ── */}
        <div
          style={{
            position: "absolute",
            left: 56,
            bottom: 34,
            color: "#334155",
            fontSize: 18,
            fontWeight: 500,
          }}
        >
          *T&amp;C apply
        </div>

        {/* ── Top-right: Warranty Seal Logo (only when a warranty period is selected) ── */}
        {warrantyYears !== null && WARRANTY_BADGE_MAP[warrantyYears] && (
          <div
            style={{
              position: "absolute",
              top: 8,
              right: 20,
              width: 168,
              height: 168,
              pointerEvents: "none",
            }}
          >
            <img
              src={WARRANTY_BADGE_MAP[warrantyYears]}
              alt={`${warrantyYears}-Year Warranty Seal`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
        )}

        {/* ── Right panel: Form fields ── */}
        <div
          style={{
            position: "absolute",
            left: 404,
            top: 0,
            right: 0,
            height: CARD_HEIGHT,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "44px 24px 4px 0px",
            boxSizing: "border-box",
          }}
        >
          {/* Form rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ paddingLeft: 46, paddingRight: 175, paddingTop: 10 }}>
              <FormLine label="Date" value={displayDate} noUnderline />
            </div>
            <div style={{ paddingLeft: 32, paddingRight: 175 }}>
              <FormLine label="IW No" value={cardNumber || ""} />
            </div>
            <FormLine label="Dr" value={doctorName} />
            <FormLine label="Pt" value={patientName} />
            <FormLine label="Case" value={material} />
            <WorkQuadrants teeth={selectedTeeth} />
          </div>

          {/* Bottom-center/right branding: GDL logo with tagline */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              marginTop: -14,
              marginLeft: -160,
              paddingRight: 74,
            }}
          >
            <img
              src="/GDL%20dental%20logo%20with%20precision%20tagline.png"
              alt={`${labInitials} - Crafting Smiles with Precision and Care`}
              style={{
                width: "100%",
                maxHeight: 196,
                objectFit: "contain",
                objectPosition: "left bottom",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>
    )
  }
)

function FormLine({
  label,
  value,
  noUnderline,
}: {
  label: string
  value: string
  noUnderline?: boolean
}) {
  return (
    <div style={{ display: "flex", alignItems: noUnderline ? "baseline" : "flex-end", minHeight: 45 }}>
      <span
        style={{
          color: "#1e293b",
          fontSize: 31,
          fontWeight: 500,
          whiteSpace: "nowrap",
          lineHeight: 1,
          paddingRight: 10,
        }}
      >
        {label} :
      </span>
      <div
        style={{
          flex: 1,
          borderBottom: noUnderline ? "none" : "2px solid #334155",
          paddingBottom: noUnderline ? 0 : 4,
          paddingLeft: 8,
          color: "#0f172a",
          fontSize: 28,
          fontWeight: 600,
          lineHeight: 1.15,
          minHeight: noUnderline ? undefined : 33,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {value}
      </div>
    </div>
  )
}

function WorkQuadrants({ teeth }: { teeth: number[] }) {
  const upperRight = teeth.filter((n) => Math.floor(n / 10) === 1).sort((a, b) => b - a).join(", ")
  const upperLeft = teeth.filter((n) => Math.floor(n / 10) === 2).sort((a, b) => a - b).join(", ")
  const lowerRight = teeth.filter((n) => Math.floor(n / 10) === 4).sort((a, b) => b - a).join(", ")
  const lowerLeft = teeth.filter((n) => Math.floor(n / 10) === 3).sort((a, b) => a - b).join(", ")

  const cellStyle: React.CSSProperties = {
    color: "#0f172a",
    fontSize: 24,
    fontWeight: 600,
    lineHeight: 1.15,
    minHeight: 28,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }

  return (
    <div style={{ display: "flex", alignItems: "center", minHeight: 64 }}>
      <span
        style={{
          color: "#1e293b",
          fontSize: 31,
          fontWeight: 500,
          whiteSpace: "nowrap",
          lineHeight: 1,
          paddingRight: 10,
        }}
      >
        Work :
      </span>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Upper quadrants (1x | 2x) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2px 1fr",
            alignItems: "end",
            borderBottom: "2px solid #334155",
          }}
        >
          <div style={{ ...cellStyle, textAlign: "right", paddingRight: 10, paddingBottom: 4 }}>
            {upperRight}
          </div>
          <div style={{ width: 2, height: 32, backgroundColor: "#334155" }} />
          <div style={{ ...cellStyle, textAlign: "left", paddingLeft: 10, paddingBottom: 4 }}>
            {upperLeft}
          </div>
        </div>
        {/* Lower quadrants (4x | 3x) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2px 1fr",
            alignItems: "start",
          }}
        >
          <div style={{ ...cellStyle, textAlign: "right", paddingRight: 10, paddingTop: 4 }}>
            {lowerRight}
          </div>
          <div style={{ width: 2, height: 32, backgroundColor: "#334155" }} />
          <div style={{ ...cellStyle, textAlign: "left", paddingLeft: 10, paddingTop: 4 }}>
            {lowerLeft}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Responsive preview wrapper ── */
export function WarrantyCardPreview({
  form,
  labSettings,
  cardNumber,
}: WarrantyCardContentProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      if (el.clientWidth > 0) {
        setScale(el.clientWidth / CARD_WIDTH)
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div
      key={`${CARD_WIDTH}x${CARD_HEIGHT}`}
      ref={containerRef}
      className="w-full relative overflow-hidden"
      style={{ aspectRatio: `${CARD_WIDTH} / ${CARD_HEIGHT}` }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          transformOrigin: "top left",
          transform: `scale(${scale})`,
        }}
      >
        <WarrantyCardContent
          form={form}
          labSettings={labSettings}
          cardNumber={cardNumber}
        />
      </div>
    </div>
  )
}
