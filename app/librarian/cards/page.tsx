"use client"

import { useState } from "react"
import { mockReaderCards, mockUsers } from "@/lib/mock-data"
import type { ReaderCard } from "@/lib/types"

export default function CardsManagement() {
  const [cards, setCards] = useState<ReaderCard[]>(mockReaderCards)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ userId: "", cardNumber: "" })

  const handleCreateCard = () => {
    if (!formData.userId || !formData.cardNumber) {
      alert("Vui lòng điền đầy đủ thông tin")
      return
    }

    const expiryDate = new Date()
    expiryDate.setFullYear(expiryDate.getFullYear() + 2)

    const newCard: ReaderCard = {
      id: `card-${cards.length}`,
      userId: formData.userId,
      cardNumber: formData.cardNumber,
      issueDate: new Date(),
      expiryDate,
      status: "active",
      createdAt: new Date(),
    }

    setCards([...cards, newCard])
    setFormData({ userId: "", cardNumber: "" })
    setShowForm(false)
    alert("Tạo thẻ độc giả thành công")
  }

  const handleSuspend = (id: string) => {
    setCards(cards.map((c) => (c.id === id ? { ...c, status: "suspended" } : c)))
  }

  const handleReactivate = (id: string) => {
    setCards(cards.map((c) => (c.id === id ? { ...c, status: "active" } : c)))
  }

  const getReaderName = (userId: string) => {
    const user = mockUsers.find((u) => u.id === userId)
    return user?.fullName || "Không xác định"
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Quản lý thẻ độc giả</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          + Tạo thẻ mới
        </button>
      </div>

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4">Tạo thẻ độc giả mới</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Chọn độc giả</label>
              <select
                value={formData.userId}
                onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                className="input-base"
              >
                <option value="">-- Chọn độc giả --</option>
                {mockUsers
                  .filter((u) => u.role === "reader")
                  .map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.fullName} ({user.email})
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Số thẻ</label>
              <input
                type="text"
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                placeholder="RC-001"
                className="input-base"
              />
            </div>

            <div className="flex gap-2">
              <button onClick={handleCreateCard} className="btn-primary flex-1">
                Tạo thẻ
              </button>
              <button
                onClick={() => {
                  setShowForm(false)
                  setFormData({ userId: "", cardNumber: "" })
                }}
                className="btn-secondary flex-1"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div key={card.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{card.cardNumber}</h3>
                <p className="text-sm text-slate-600">{getReaderName(card.userId)}</p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-medium rounded ${
                  card.status === "active"
                    ? "bg-green-100 text-green-700"
                    : card.status === "suspended"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                }`}
              >
                {card.status === "active" ? "Hoạt động" : card.status === "suspended" ? "Tạm khóa" : "Hết hạn"}
              </span>
            </div>

            <div className="text-sm text-slate-600 mb-4">
              <p>Cấp: {new Date(card.issueDate).toLocaleDateString("vi-VN")}</p>
              <p>Hết hạn: {new Date(card.expiryDate).toLocaleDateString("vi-VN")}</p>
            </div>

            {card.status === "active" ? (
              <button
                onClick={() => handleSuspend(card.id)}
                className="w-full px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium text-sm"
              >
                Tạm khóa
              </button>
            ) : (
              <button
                onClick={() => handleReactivate(card.id)}
                className="w-full px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium text-sm"
              >
                Kích hoạt lại
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
