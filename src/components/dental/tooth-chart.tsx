"use client"

import { X } from "lucide-react"
import { cn } from "@/lib/utils"

const UPPER_LEFT = [18, 17, 16, 15, 14, 13, 12, 11]  // patient's right (screen left)
const UPPER_RIGHT = [21, 22, 23, 24, 25, 26, 27, 28] // patient's left (screen right)
const LOWER_LEFT = [48, 47, 46, 45, 44, 43, 42, 41]  // patient's right
const LOWER_RIGHT = [31, 32, 33, 34, 35, 36, 37, 38] // patient's left

type ToothShape = {
  width: number
  height: number
  outline: string
  cej: string
  detail?: string
}

function getToothShape(toothNum: number, isUpper: boolean): ToothShape {
  const d = toothNum % 10

  // Central incisor
  if (d === 1) {
    return isUpper
      ? {
          width: 22,
          height: 48,
          outline:
            "M 11,2 C 13.5,2 15,12 16,23 C 18,28 19.5,35 19,43 C 18.8,45.2 16.5,46 11,46 C 5.5,46 3.2,45.2 3,43 C 2.5,35 4,28 6,23 C 7,12 8.5,2 11,2 Z",
          cej: "M 6,23 Q 11,20 16,23",
          detail: "M 7,38 Q 11,39.5 15,38",
        }
      : {
          width: 17,
          height: 46,
          outline:
            "M 8.5,44 C 6.5,44 5.5,34 4.8,23 C 3.2,17 2.2,10 2.5,4.2 C 2.7,2.4 4.8,2 8.5,2 C 12.2,2 14.3,2.4 14.5,4.2 C 14.8,10 13.8,17 12.2,23 C 11.5,34 10.5,44 8.5,44 Z",
          cej: "M 4.8,23 Q 8.5,25.5 12.2,23",
          detail: "M 5.5,8 Q 8.5,6.8 11.5,8",
        }
  }

  // Lateral incisor
  if (d === 2) {
    return isUpper
      ? {
          width: 19,
          height: 46,
          outline:
            "M 9.5,2 C 11.8,2 13,11 14,22 C 15.8,27 16.8,34 16.2,41.5 C 15.8,43.8 13.2,44.5 9.5,44.5 C 5.8,44.5 3.2,43.8 2.8,41.5 C 2.2,34 3.2,27 5,22 C 6,11 7.2,2 9.5,2 Z",
          cej: "M 5,22 Q 9.5,19.2 14,22",
          detail: "M 6,37 Q 9.5,38.5 13,37",
        }
      : {
          width: 18,
          height: 46,
          outline:
            "M 9,44 C 7,44 5.8,34 5,23 C 3.4,17 2.4,10 2.8,4.2 C 3,2.4 5.2,2 9,2 C 12.8,2 15,2.4 15.2,4.2 C 15.6,10 14.6,17 13,23 C 12.2,34 11,44 9,44 Z",
          cej: "M 5,23 Q 9,25.5 13,23",
          detail: "M 6,8 Q 9,6.8 12,8",
        }
  }

  // Canine (pointed cusp, longest root)
  if (d === 3) {
    return isUpper
      ? {
          width: 21,
          height: 52,
          outline:
            "M 10.5,2 C 13,2 14.5,13 15.5,24 C 17.8,29 18.8,36 17.5,42 C 16,46 12.5,49.5 10.5,50 C 8.5,49.5 5,46 3.5,42 C 2.2,36 3.2,29 5.5,24 C 6.5,13 8,2 10.5,2 Z",
          cej: "M 5.5,24 Q 10.5,21 15.5,24",
          detail: "M 10.5,28 L 10.5,45",
        }
      : {
          width: 20,
          height: 50,
          outline:
            "M 10,48 C 7.6,48 6.2,37 5.4,26 C 3.2,21 2.2,14 3.4,8.5 C 4.8,4.8 8.2,2.4 10,2 C 11.8,2.4 15.2,4.8 16.6,8.5 C 17.8,14 16.8,21 14.6,26 C 13.8,37 12.4,48 10,48 Z",
          cej: "M 5.4,26 Q 10,28.8 14.6,26",
          detail: "M 10,7 L 10,22",
        }
  }

  // Premolars
  if (d === 4 || d === 5) {
    return isUpper
      ? {
          width: 22,
          height: 46,
          outline:
            "M 11,2 C 13.5,2 15,12 16.2,22 C 18.8,27 19.8,34 18.5,40 C 17,43 13.5,44.2 11,44.5 C 8.5,44.2 5,43 3.5,40 C 2.2,34 3.2,27 5.8,22 C 7,12 8.5,2 11,2 Z",
          cej: "M 5.8,22 Q 11,19.5 16.2,22",
          detail: "M 7,37 Q 11,40.5 15,37",
        }
      : {
          width: 22,
          height: 46,
          outline:
            "M 11,44 C 8.5,44 7,34 5.8,24 C 3.2,19 2.2,12 3.5,6.5 C 5,3.5 8.5,2.2 11,2 C 13.5,2.2 17,3.5 18.5,6.5 C 19.8,12 18.8,19 16.2,24 C 15,34 13.5,44 11,44 Z",
          cej: "M 5.8,24 Q 11,26.5 16.2,24",
          detail: "M 7,9 Q 11,5.5 15,9",
        }
  }

  // First & second molars (multi-cusp crown + two curved roots)
  if (d === 6 || d === 7) {
    return isUpper
      ? {
          width: 28,
          height: 48,
          outline:
            "M 6.5,2 C 9,2 10.5,10 12.2,14.5 C 13.4,15.5 14.6,15.5 15.8,14.5 C 17.5,10 19,2 21.5,2 C 23.8,2 24.5,12 24.5,23 C 26.5,28 27,36 25.5,42 C 24.2,45 20.5,46.2 17.5,45.5 C 15.6,45 14.6,43.5 14,42.5 C 13.4,43.5 12.4,45 10.5,45.5 C 7.5,46.2 3.8,45 2.5,42 C 1,36 1.5,28 3.5,23 C 3.5,12 4.2,2 6.5,2 Z",
          cej: "M 3.5,23 Q 14,20.5 24.5,23",
          detail: "M 14,31 L 14,42.5 M 8.5,38 Q 14,35 19.5,38",
        }
      : {
          width: 28,
          height: 48,
          outline:
            "M 6.5,46 C 4.2,46 3.5,36 3.5,25 C 1.5,20 1,12 2.5,6 C 3.8,3 7.5,1.8 10.5,2.5 C 12.4,3 13.4,4.5 14,5.5 C 14.6,4.5 15.6,3 17.5,2.5 C 20.5,1.8 24.2,3 25.5,6 C 27,12 26.5,20 24.5,25 C 24.5,36 23.8,46 21.5,46 C 19,46 17.5,38 15.8,33.5 C 14.6,32.5 13.4,32.5 12.2,33.5 C 10.5,38 9,46 6.5,46 Z",
          cej: "M 3.5,25 Q 14,27.5 24.5,25",
          detail: "M 14,17 L 14,5.5 M 8.5,10 Q 14,13 19.5,10",
        }
  }

  // Wisdom teeth / third molars (d === 8)
  return isUpper
    ? {
        width: 25,
        height: 44,
        outline:
          "M 6.5,2 C 8.6,2 10,9 11.2,13 C 12.1,14 12.9,14 13.8,13 C 15,9 16.4,2 18.5,2 C 20.6,2 21.5,11 21.8,21 C 23.5,26 24,33 22.5,38.5 C 21.2,41.2 18,42.2 15.5,41.5 C 13.8,41 13,39.8 12.5,39 C 12,39.8 11.2,41 9.5,41.5 C 7,42.2 3.8,41.2 2.5,38.5 C 1,33 1.5,26 3.2,21 C 3.5,11 4.4,2 6.5,2 Z",
        cej: "M 3.2,21 Q 12.5,18.8 21.8,21",
        detail: "M 12.5,29 L 12.5,39",
      }
    : {
        width: 25,
        height: 44,
        outline:
          "M 6.5,42 C 4.4,42 3.5,33 3.2,23 C 1.5,18 1,11 2.5,5.5 C 3.8,2.8 7,1.8 9.5,2.5 C 11.2,3 12,4.2 12.5,5 C 13,4.2 13.8,3 15.5,2.5 C 18,1.8 21.2,2.8 22.5,5.5 C 24,11 23.5,18 21.8,23 C 21.5,33 20.6,42 18.5,42 C 16.4,42 15,35 13.8,31 C 12.9,30 12.1,30 11.2,31 C 10,35 8.6,42 6.5,42 Z",
        cej: "M 3.2,23 Q 12.5,25.2 21.8,23",
        detail: "M 12.5,15 L 12.5,5",
      }
}

interface ToothButtonProps {
  toothNum: number
  isUpper: boolean
  isSelected: boolean
  onToggle: (n: number) => void
}

function ToothButton({ toothNum, isUpper, isSelected, onToggle }: ToothButtonProps) {
  const shape = getToothShape(toothNum, isUpper)
  const fill = isSelected ? "#0d9488" : "#f8fafc"
  const stroke = isSelected ? "#0f766e" : "#94a3b8"
  const innerStroke = isSelected ? "rgba(255,255,255,0.45)" : "#cbd5e1"
  const numberLabel = (
    <span
      className={cn(
        "text-[10px] leading-none font-medium select-none transition-colors",
        isSelected ? "text-teal-700 font-semibold" : "text-slate-500"
      )}
    >
      {toothNum}
    </span>
  )

  return (
    <button
      type="button"
      onClick={() => onToggle(toothNum)}
      aria-pressed={isSelected}
      aria-label={`Tooth ${toothNum}${isSelected ? ", selected" : ""}`}
      className={cn(
        "flex flex-col items-center gap-0.5 rounded px-0.5 py-0.5 transition-all cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dental-teal)] focus-visible:ring-offset-1",
        "hover:opacity-85 active:scale-95"
      )}
    >
      {isUpper && numberLabel}
      <svg
        width={shape.width}
        height={shape.height}
        viewBox={`0 0 ${shape.width} ${shape.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={shape.outline}
          fill={fill}
          stroke={stroke}
          strokeWidth={1.25}
          strokeLinejoin="round"
        />
        <path
          d={shape.cej}
          stroke={innerStroke}
          strokeWidth={1}
          strokeLinecap="round"
        />
        {shape.detail && (
          <path
            d={shape.detail}
            stroke={innerStroke}
            strokeWidth={0.9}
            strokeLinecap="round"
          />
        )}
      </svg>
      {!isUpper && numberLabel}
    </button>
  )
}

interface ToothChartProps {
  selectedTeeth: number[]
  onToggle: (n: number) => void
  onClear: () => void
}

export function ToothChart({ selectedTeeth, onToggle, onClear }: ToothChartProps) {
  const count = selectedTeeth.length
  const sorted = [...selectedTeeth].sort((a, b) => a - b)

  return (
    <div className="space-y-3">
      {/* Arch labels */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-medium px-1">
        <span>Patient's Right</span>
        <span>Patient's Left</span>
      </div>

      {/* Chart container */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 overflow-x-auto">
        <div className="min-w-[480px]">

          {/* UPPER JAW label */}
          <div className="text-center text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Upper Jaw
          </div>

          {/* Upper arch */}
          <div className="flex items-end justify-center gap-px">
            <div className="flex items-end gap-px">
              {UPPER_LEFT.map((n) => (
                <ToothButton key={n} toothNum={n} isUpper onToggle={onToggle} isSelected={selectedTeeth.includes(n)} />
              ))}
            </div>
            {/* Midline */}
            <div className="w-px self-stretch mx-1.5 bg-slate-300" />
            <div className="flex items-end gap-px">
              {UPPER_RIGHT.map((n) => (
                <ToothButton key={n} toothNum={n} isUpper onToggle={onToggle} isSelected={selectedTeeth.includes(n)} />
              ))}
            </div>
          </div>

          {/* Occlusal gap */}
          <div className="flex items-center justify-center gap-2 my-2">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[10px] text-slate-300 font-medium whitespace-nowrap">occlusal</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Lower arch */}
          <div className="flex items-start justify-center gap-px">
            <div className="flex items-start gap-px">
              {LOWER_LEFT.map((n) => (
                <ToothButton key={n} toothNum={n} isUpper={false} onToggle={onToggle} isSelected={selectedTeeth.includes(n)} />
              ))}
            </div>
            <div className="w-px self-stretch mx-1.5 bg-slate-300" />
            <div className="flex items-start gap-px">
              {LOWER_RIGHT.map((n) => (
                <ToothButton key={n} toothNum={n} isUpper={false} onToggle={onToggle} isSelected={selectedTeeth.includes(n)} />
              ))}
            </div>
          </div>

          {/* LOWER JAW label */}
          <div className="text-center text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">
            Lower Jaw
          </div>

        </div>
      </div>

      {/* Controls row */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {count === 0
            ? "Click teeth to select them"
            : `${count} tooth${count !== 1 ? " numbers" : ""} selected`}
        </p>
        {count > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-slate-500 hover:text-slate-700 underline underline-offset-2 transition-colors"
          >
            Clear selection
          </button>
        )}
      </div>

      {/* Selected chips */}
      {count > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {sorted.map((n) => (
            <span
              key={n}
              className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-medium px-2 py-0.5"
            >
              {n}
              <button
                type="button"
                onClick={() => onToggle(n)}
                aria-label={`Remove tooth ${n}`}
                className="ml-0.5 text-teal-500 hover:text-teal-700 transition-colors"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
