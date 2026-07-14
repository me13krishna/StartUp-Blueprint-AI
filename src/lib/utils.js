import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * Converts a blueprint section object or array to a human-readable string for copying.
 */
export function blueprintSectionToText(data) {
  if (typeof data === 'string') return data
  if (Array.isArray(data)) {
    return data.map((item, i) => {
      if (typeof item === 'string') return `• ${item}`
      if (typeof item === 'object') {
        return Object.entries(item)
          .map(([k, v]) => `${formatKey(k)}: ${v}`)
          .join('\n')
      }
      return `${i + 1}. ${item}`
    }).join('\n')
  }
  if (typeof data === 'object' && data !== null) {
    return Object.entries(data)
      .map(([k, v]) => `${formatKey(k)}: ${blueprintSectionToText(v)}`)
      .join('\n')
  }
  return String(data)
}

/**
 * Formats camelCase keys to Title Case with spaces.
 */
export function formatKey(key) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim()
}

/**
 * Generates a downloadable PDF from the blueprint dashboard.
 */
export async function downloadBlueprintPDF(elementId, filename = 'startup-blueprint.pdf') {
  const { default: html2canvas } = await import('html2canvas')
  const { default: jsPDF } = await import('jspdf')

  const element = document.getElementById(elementId)
  if (!element) return

  const canvas = await html2canvas(element, {
    scale: 1.5,
    useCORS: true,
    logging: false,
    backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#ffffff',
  })

  const imgWidth = 210 // A4 width in mm
  const imgHeight = (canvas.height * imgWidth) / canvas.width
  const pdf = new jsPDF('p', 'mm', 'a4')

  let heightLeft = imgHeight
  let position = 0

  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight)
  heightLeft -= 297 // A4 height in mm

  while (heightLeft > 0) {
    position = heightLeft - imgHeight
    pdf.addPage()
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= 297
  }

  pdf.save(filename)
}

/**
 * Returns the risk level badge color classes.
 */
export function getRiskColor(level) {
  const map = {
    High: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    Medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  }
  return map[level] || map.Medium
}

/**
 * Truncates text to a given length with ellipsis.
 */
export function truncate(text, length = 100) {
  if (!text || text.length <= length) return text
  return text.slice(0, length) + '...'
}
