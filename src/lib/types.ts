export type CardColor = "blue" | "red"

export interface CardFormData {
  cardNumber: string
  doctorName: string
  patientName: string
  issueDate: string
  selectedTeeth: number[]
  material: string
  warrantyYears: number | null
  cardColor?: CardColor
}

export interface CardRecord extends CardFormData {
  id: string
  cardNumber: string
  labNameSnapshot: string
  labLogoSnapshot: string
  createdAt: string
}

export interface LabSettings {
  labName: string
  labLogo: string
}

export interface ValidationErrors {
  cardNumber?: string
  doctorName?: string
  patientName?: string
  issueDate?: string
  selectedTeeth?: string
  material?: string
  warrantyYears?: string
}

export const MATERIALS = [
  "Zirconia",
  "Zirconia Mono",
  "Zirconia Layering",
  "CAD/CAM PFM",
  "DMLS PFM",
  "E.max Layering",
] as const

export const WARRANTY_OPTIONS = [5, 10, 15, 20] as const

export const DEFAULT_LAB_SETTINGS: LabSettings = {
  labName: "Grace Dental Lab",
  labLogo: "",
}

export function emptyFormData(): CardFormData {
  return {
    cardNumber: "",
    doctorName: "",
    patientName: "",
    issueDate: new Date().toISOString().split("T")[0],
    selectedTeeth: [],
    material: "",
    warrantyYears: null,
    cardColor: "blue",
  }
}
