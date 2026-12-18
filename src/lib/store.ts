"use client"

import type { CardColor, CardRecord, CardFormData, LabSettings } from "./types"
import { DEFAULT_LAB_SETTINGS } from "./types"

const CARDS_KEY = "dental-lab-cards"

// Automatically purge any settings data from localStorage
if (typeof window !== "undefined") {
  try {
    localStorage.removeItem("dental-lab-settings")
  } catch {}
}

export function loadCards(): CardRecord[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(CARDS_KEY)
    if (!raw) return []
    const cards = JSON.parse(raw) as CardRecord[]
    let changed = false
    const sanitized = cards.map((c) => {
      if (c.labLogoSnapshot || (c.labNameSnapshot && c.labNameSnapshot !== DEFAULT_LAB_SETTINGS.labName)) {
        changed = true
        return {
          ...c,
          labNameSnapshot: DEFAULT_LAB_SETTINGS.labName,
          labLogoSnapshot: "",
        }
      }
      return c
    })
    if (changed) {
      saveCards(sanitized)
    }
    return sanitized
  } catch {
    return []
  }
}

function saveCards(cards: CardRecord[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(CARDS_KEY, JSON.stringify(cards))
  } catch {}
}

export function loadSettings(): LabSettings {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem("dental-lab-settings")
    } catch {}
  }
  return DEFAULT_LAB_SETTINGS
}

export function saveSettings(_settings: LabSettings): void {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem("dental-lab-settings")
    } catch {}
  }
}

export function createCard(
  form: CardFormData,
  settings: LabSettings
): CardRecord {
  const card: CardRecord = {
    ...form,
    id: crypto.randomUUID(),
    cardNumber: form.cardNumber.trim(),
    labNameSnapshot: settings.labName,
    labLogoSnapshot: settings.labLogo,
    createdAt: new Date().toISOString(),
  }
  const cards = loadCards()
  cards.unshift(card)
  saveCards(cards)
  return card
}

export function getCardById(id: string): CardRecord | undefined {
  return loadCards().find((c) => c.id === id)
}

export function deleteCard(id: string): void {
  const cards = loadCards().filter((c) => c.id !== id)
  saveCards(cards)
}

export function updateCardColor(id: string, cardColor: CardColor): void {
  const cards = loadCards().map((c) => (c.id === id ? { ...c, cardColor } : c))
  saveCards(cards)
}

export function updateCardWarranty(id: string, warrantyYears: number): void {
  const cards = loadCards().map((c) => (c.id === id ? { ...c, warrantyYears } : c))
  saveCards(cards)
}

export function validateForm(
  form: CardFormData
): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!form.cardNumber.trim()) errors.cardNumber = "IW No is required."
  if (!form.doctorName.trim()) errors.doctorName = "Doctor's name is required."
  if (!form.patientName.trim()) errors.patientName = "Patient's name is required."
  if (!form.issueDate) errors.issueDate = "Issue date is required."
  if (form.selectedTeeth.length === 0) errors.selectedTeeth = "Select at least one tooth."
  if (!form.material) errors.material = "Select a material."
  if (!form.warrantyYears) errors.warrantyYears = "Select a warranty period."
  return errors
}
