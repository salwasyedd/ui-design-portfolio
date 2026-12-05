import { useEffect } from 'react'
import { Check, X } from 'lucide-react'
import { useArchive } from '../../context/ArchiveContext.jsx'

export default function Toast() {
  const { toast, dismissToast } = useArchive()

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(dismissToast, 3500)
    return () => clearTimeout(t)
  }, [toast, dismissToast])

  if (!toast) return null

  return (
    <div className="toast" role="status">
      <Check size={18} aria-hidden="true" />
      <span>{toast.message}</span>
      <button type="button" aria-label="Dismiss message" onClick={dismissToast}>
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}