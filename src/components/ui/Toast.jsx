import { useEffect } from 'react'

// Child -> parent: calls onClose (given by the parent) after 3 s or when the user clicks the cross.
function Toast({ message, variant = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [message, onClose])

  const styles = variant === 'danger' ? 'bg-danger-soft text-danger' : 'bg-success-soft text-success'
  return (
    <div role="status" className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium shadow-lg ${styles}`}>
      <span>{message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss" className="text-lg leading-none">×</button>
    </div>
  )
}

export default Toast
