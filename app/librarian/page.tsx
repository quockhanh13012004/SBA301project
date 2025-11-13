"use client"

import { mockLoanRecords, mockReaderCards, mockBooks } from "@/lib/mock-data"

export default function LibrarianDashboard() {
  const activeLoans = mockLoanRecords.filter((l) => l.status === "active")
  const overdueLoans = activeLoans.filter((l) => new Date(l.dueDate) < new Date())

  const stats = [
    { label: "Phiếu mượn hoạt động", value: activeLoans.length, color: "bg-blue-500" },
    { label: "Quá hạn", value: overdueLoans.length, color: "bg-red-500" },
    { label: "Thẻ độc giả", value: mockReaderCards.length, color: "bg-green-500" },
    { label: "Tổng sách", value: mockBooks.length, color: "bg-purple-500" },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Bảng điều khiển nhân viên</h1>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="card">
            <div className={`inline-block ${stat.color} text-white p-3 rounded-lg mb-4`}>
              <div className="text-2xl font-bold">{stat.value}</div>
            </div>
            <p className="text-slate-600 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Overdue Loans Alert */}
      {overdueLoans.length > 0 && (
        <div className="card bg-red-50 border-2 border-red-200 mb-8">
          <h2 className="text-lg font-bold text-red-900 mb-4">⚠️ {overdueLoans.length} Phiếu mượn quá hạn</h2>
          <div className="space-y-2">
            {overdueLoans.slice(0, 3).map((loan) => (
              <div key={loan.id} className="p-3 bg-red-100 rounded text-red-900 text-sm">
                <p>
                  Phiếu #{loan.id} - Quá hạn từ {new Date(loan.dueDate).toLocaleDateString("vi-VN")}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Phiếu mượn gần đây</h2>
          <div className="space-y-3">
            {activeLoans.slice(0, 5).map((loan) => (
              <div key={loan.id} className="p-3 bg-slate-50 rounded">
                <p className="font-medium text-slate-900">Phiếu #{loan.id}</p>
                <p className="text-sm text-slate-600">
                  {loan.items.length} sách - Hạn {new Date(loan.dueDate).toLocaleDateString("vi-VN")}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Thẻ độc giả hoạt động</h2>
          <div className="space-y-3">
            {mockReaderCards
              .filter((c) => c.status === "active")
              .map((card) => (
                <div key={card.id} className="p-3 bg-slate-50 rounded">
                  <p className="font-medium text-slate-900">{card.cardNumber}</p>
                  <p className="text-sm text-slate-600">
                    Hết hạn: {new Date(card.expiryDate).toLocaleDateString("vi-VN")}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
