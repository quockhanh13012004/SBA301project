"use client"

import { useState } from "react"

interface ConfirmationDialogProps {
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
}

export function useConfirmation(
  onConfirm: () => void,
  title: string,
  message: string,
  confirmText = "Xác nhận",
  cancelText = "Hủy",
) {
  const [isOpen, setIsOpen] = useState(false)

  const show = () => setIsOpen(true)

  const handleConfirm = () => {
    onConfirm()
    setIsOpen(false)
  }

  const handleCancel = () => {
    setIsOpen(false)
  }

  const Component = () =>
    isOpen ? (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-sm w-full p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-slate-600 mb-6">{message}</p>
          <div className="flex gap-3">
            <button onClick={handleCancel} className="flex-1 btn-secondary">
              {cancelText}
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors"
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    ) : null

  return { show, Component }
}
