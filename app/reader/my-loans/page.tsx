"use client"

import { useState } from "react"
import { mockLoanRecords, mockBooks } from "@/lib/mock-data"

export default function MyLoansPage() {
  const [loans] = useState(mockLoanRecords.filter((l) => l.status === "active"))

  const getBookTitle = (bookId: string) => {
    const book = mockBooks.find((b) => b.id === bookId)
    return book?.title || "Không xác định"
  }

  const getBookAuthor = (bookId: string) => {
    const book = mockBooks.find((b) => b.id === bookId)
    return book?.author || "Không xác định"
  }

  const isOverdue = (dueDate: Date) => {
    return new Date(dueDate) < new Date()
  }

  const daysRemaining = (dueDate: Date) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Phiếu mượn của tôi</h1>
      <p className="text-slate-600 mb-8">Quản lý các phiếu mượn sách của bạn</p>

      {loans.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-4xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Bạn chưa mượn sách</h2>
          <p className="text-slate-600">Hãy đi đến trang tìm kiếm để mượn sách yêu thích của bạn</p>
        </div>
      ) : (
        <div className="space-y-4">
          {loans.map((loan) => (
            <div
              key={loan.id}
              className={`rounded-lg shadow-md p-6 ${
                isOverdue(loan.dueDate) ? "bg-red-50 border-2 border-red-300" : "bg-white border border-slate-200"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Phiếu #{loan.id}</h3>
                  <p className="text-sm text-slate-600">
                    Ngày mượn: {new Date(loan.loanDate).toLocaleDateString("vi-VN")}
                  </p>
                </div>
                <div className="text-right">
                  {isOverdue(loan.dueDate) ? (
                    <div>
                      <span className="inline-block px-3 py-1 bg-red-600 text-white text-sm font-medium rounded mb-2">
                        Quá hạn
                      </span>
                      <p className="text-red-600 font-medium">{Math.abs(daysRemaining(loan.dueDate))} ngày quá hạn</p>
                    </div>
                  ) : (
                    <div>
                      <span className="inline-block px-3 py-1 bg-green-600 text-white text-sm font-medium rounded mb-2">
                        Hoạt động
                      </span>
                      <p className="text-green-600 font-medium">Còn {daysRemaining(loan.dueDate)} ngày</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-4 pb-4 border-b border-slate-200">
                <p className="text-sm font-medium text-slate-700 mb-3">Danh sách sách:</p>
                <div className="space-y-2">
                  {loan.items.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 p-3 bg-slate-100 rounded">
                      <div className="text-2xl">📖</div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{getBookTitle(item.bookId)}</p>
                        <p className="text-sm text-slate-600">{getBookAuthor(item.bookId)}</p>
                      </div>
                      <span className="text-sm font-medium text-slate-600">x{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                <div>
                  <p className="text-slate-600">Ngày mượn</p>
                  <p className="font-medium">{new Date(loan.loanDate).toLocaleDateString("vi-VN")}</p>
                </div>
                <div>
                  <p className="text-slate-600">Hạn trả</p>
                  <p className={`font-medium ${isOverdue(loan.dueDate) ? "text-red-600" : "text-green-600"}`}>
                    {new Date(loan.dueDate).toLocaleDateString("vi-VN")}
                  </p>
                </div>
                <div>
                  <p className="text-slate-600">Tổng sách</p>
                  <p className="font-medium">{loan.items.length} cuốn</p>
                </div>
              </div>

              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors">
                Chi tiết phiếu mượn
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
