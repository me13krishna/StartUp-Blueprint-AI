import { useState, useCallback } from 'react'

export function useCopyToClipboard() {
  const [copiedId, setCopiedId] = useState(null)

  const copy = useCallback(async (text, id) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
      return true
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.focus()
      textarea.select()
      const success = document.execCommand('copy')
      document.body.removeChild(textarea)
      if (success) {
        setCopiedId(id)
        setTimeout(() => setCopiedId(null), 2000)
      }
      return success
    }
  }, [])

  return { copy, copiedId }
}
