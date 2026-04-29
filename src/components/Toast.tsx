'use client'

import { useState, useEffect } from 'react'

interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

let toastId = 0
const listeners: Set<(toast: Toast) => void> = new Set()

export function showToast(message: string, type: Toast['type'] = 'info') {
  const toast: Toast = { id: ++toastId, message, type }
  listeners.forEach(listener => listener(toast))
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    const handler = (toast: Toast) => {
      setToasts(prev => [...prev, toast])
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== toast.id))
      }, 3000)
    }
    listeners.add(handler)
    return () => { listeners.delete(handler) }
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`
            px-4 py-3 rounded-lg shadow-lg animate-slide-up
            ${toast.type === 'success' ? 'bg-success/20 border border-success/50 text-success' : ''}
            ${toast.type === 'error' ? 'bg-danger/20 border border-danger/50 text-danger' : ''}
            ${toast.type === 'info' ? 'bg-primary/20 border border-primary/50 text-primary' : ''}
          `}
        >
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      ))}
    </div>
  )
}
