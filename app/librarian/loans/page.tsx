"use client"

import { useState } from "react"
import { mockLoanRecords, mockReaderCards, mockBooks } from "@/lib/mock-data"
import type { LoanRecord, LoanItem } from "@/lib/types"

export default function LoansManagement() {
  const [loans, setLoans] = useState<LoanRecord[]>(mockLoanRecords)
  const [showForm, setShowForm] = useState(false)
  const [selectedReader, setSelectedReader] = useState("")
  const [selectedBooks, setSelectedBooks] = useState<string[]>([])

  const handleCreateLoan = () => {
    if (!selectedReader || selectedBooks.length === 0) {
      alert("Vui lòng chọn độc giả và sách")
      return
    }

    const dueDate = new Date()
    dueDate.setDate(dueDate.getDate() + 14) // 2 weeks

    const items: LoanItem[] = selectedBooks.map((bookId, idx) => ({
      id: `item-${loans.length}-${idx}`,
      loanId: `loan-${loans.length}`,
      bookId,
      quantity: 1,
      returnedQuantity: 0,
      status: "active",
    }))

    const newLoan: LoanRecord = {
      id: `loan-${loans.length}`,
      cardId: selectedReader,
      loanDate: new Date(),
      dueDate,
      status: "active",
      items,
      createdBy: "current-user",
      createdAt: new Date(),
    }

    setLoans([...loans, newLoan])
    setSelectedReader("")
    setSelectedBooks([])
    setShowForm(false)
    alert("Tạo phiếu mượn thành công")
  }

  const handleReturnBook = (loanId: string) => {
    setLoans(
      loans.map((l) => {
        if (l.id === loanId) {
          return {
            ...l,
            status: "returned",
            returnDate: new Date(),
            items: l.items.map((item) => ({ ...item, status: "returned", returnedQuantity: item.quantity })),
          }
        }
        return l
      }),
    )
    alert("Đã xác nhận trả sách")
  }

  const getReaderName = (cardId: string) => {
    const card = mockReaderCards.find((c) => c.id === cardId)
    return card?.cardNumber || "Không xác định"
  }

  const getBookTitle = (bookId: string) => {
    const book = mockBooks.find((b) => b.id === bookId)
    return book?.title || "Không xác định"
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Quản lý phiếu mượn</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Tạo phiếu mượn
        </button>
      </div>

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4">Tạo phiếu mượn mới</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Chọn độc giả</label>
              <select value={selectedReader} onChange={(e) => setSelectedReader(e.target.value)} className="input-base">
                <option value="">-- Chọn độc giả --</option>
                {mockReaderCards.map((card) => (
                  <option key={card.id} value={card.id}>
                    {card.cardNumber} - {card.status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Chọn sách</label>
              <div className="space-y-2 border border-slate-300 rounded-lg p-3 max-h-40 overflow-y-auto">
                {mockBooks.map((book) => (
                  <label key={book.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBooks.includes(book.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedBooks([...selectedBooks, book.id])
                        } else {
                          setSelectedBooks(selectedBooks.filter((id) => id !== book.id))
                        }
                      }}
                    />
                    <span className="text-sm">
                      {book.title} ({book.availableCopies} khả dụng)
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={handleCreateLoan} className="btn-primary flex-1">
                Tạo phiếu mượn
              </button>
              <button
                onClick={() => {
                  setShowForm(false)
                  setSelectedReader("")
                  setSelectedBooks([])
                }}
                className="btn-secondary flex-1"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loans List */}
      <div className="space-y-4">
        {loans.map((loan) => (
          <div key={loan.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Phiếu #{loan.id}</h3>
                <p className="text-sm text-slate-600">Độc giả: {getReaderName(loan.cardId)}</p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm font-medium ${
                  loan.status === "active" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                }`}
              >
                {loan.status === "active" ? "Hoạt động" : "Đã trả"}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4 text-sm">
              <div>
                <p className="text-slate-600">Ngày mượn</p>
                <p className="font-medium">{new Date(loan.loanDate).toLocaleDateString("vi-VN")}</p>
              </div>
              <div>
                <p className="text-slate-600">Hạn trả</p>
                <p
                  className={`font-medium ${new Date(loan.dueDate) < new Date() && loan.status === "active" ? "text-red-600" : ""}`}
                >
                  {new Date(loan.dueDate).toLocaleDateString("vi-VN")}
                </p>
              </div>
              <div>
                <p className="text-slate-600">Số sách</p>
                <p className="font-medium">{loan.items.length}</p>
              </div>
              <div>
                <p className="text-slate-600">Trả về</p>
                <p className="font-medium">
                  {loan.returnDate ? new Date(loan.returnDate).toLocaleDateString("vi-VN") : "Chưa trả"}
                </p>
              </div>
            </div>

            <div className="mb-4 border-t pt-4">
              <p className="text-sm font-medium text-slate-700 mb-2">Chi tiết sách:</p>
              <div className="space-y-1">
                {loan.items.map((item) => (
                  <p key={item.id} className="text-sm text-slate-600">
                    • {getBookTitle(item.bookId)} (x{item.quantity})
                  </p>
                ))}
              </div>
            </div>

            {loan.status === "active" && (
              <button
                onClick={() => handleReturnBook(loan.id)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
              >
                Xác nhận đã trả
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
