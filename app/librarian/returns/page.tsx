"use client"

import { useState } from "react"
import { mockLoanRecords, mockReaderCards } from "@/lib/mock-data"

export default function ReturnsPage() {
  const [loans] = useState(mockLoanRecords.filter((l) => l.status === "active"))

  const getReaderName = (cardId: string) => {
    const card = mockReaderCards.find((c) => c.id === cardId)
    return card?.cardNumber || "Không xác định"
  }

  const isOverdue = (dueDate: Date) => {
    return new Date(dueDate) < new Date()
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Phiếu trả sách</h1>

      <div className="space-y-4">
        {loans.map((loan) => (
          <div key={loan.id} className={`card ${isOverdue(loan.dueDate) ? "border-2 border-red-300 bg-red-50" : ""}`}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Phiếu #{loan.id}</h3>
                <p className="text-sm text-slate-600">Độc giả: {getReaderName(loan.cardId)}</p>
              </div>
              {isOverdue(loan.dueDate) && (
                <span className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded">⚠️ Quá hạn</span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
              <div>
                <p className="text-slate-600">Ngày mượn</p>
                <p className="font-medium">{new Date(loan.loanDate).toLocaleDateString("vi-VN")}</p>
              </div>
              <div>
                <p className="text-slate-600">Hạn trả</p>
                <p className={`font-medium ${isOverdue(loan.dueDate) ? "text-red-600" : ""}`}>
                  {new Date(loan.dueDate).toLocaleDateString("vi-VN")}
                </p>
              </div>
              <div>
                <p className="text-slate-600">Số sách</p>
                <p className="font-medium">{loan.items.length}</p>
              </div>
            </div>

            <div className="mb-4 border-t pt-4">
              <p className="text-sm font-medium text-slate-700 mb-2">Chi tiết sách:</p>
              <div className="space-y-1">
                {loan.items.map((item) => (
                  <label key={item.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span>Sách #{item.bookId}</span>
                  </label>
                ))}
              </div>
            </div>

            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Xác nhận trả sách
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
