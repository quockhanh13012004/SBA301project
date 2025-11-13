"use client"
import { mockUsers, mockBooks, mockCategories } from "@/lib/mock-data"

export default function AdminDashboard() {
  const librarians = mockUsers.filter((u) => u.role === "librarian")
  const readers = mockUsers.filter((u) => u.role === "reader")
  const books = mockBooks
  const categories = mockCategories

  const stats = [
    { label: "Tổng sách", value: books.length, color: "bg-blue-500" },
    { label: "Thể loại", value: categories.length, color: "bg-green-500" },
    { label: "Nhân viên", value: librarians.length, color: "bg-purple-500" },
    { label: "Người đọc", value: readers.length, color: "bg-orange-500" },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Bảng điều khiển Admin</h1>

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

      {/* Recent Books */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Sách gần đây</h2>
          <div className="space-y-3">
            {books.slice(0, 5).map((book) => (
              <div key={book.id} className="flex justify-between items-start p-3 bg-slate-50 rounded">
                <div>
                  <p className="font-medium text-slate-900">{book.title}</p>
                  <p className="text-sm text-slate-600">{book.author}</p>
                </div>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {book.availableCopies}/{book.totalCopies}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Thống kê nhanh</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Sách khả dụng</span>
              <span className="font-bold text-green-600">{books.reduce((sum, b) => sum + b.availableCopies, 0)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Sách đã mượn</span>
              <span className="font-bold text-orange-600">
                {books.reduce((sum, b) => sum + (b.totalCopies - b.availableCopies), 0)}
              </span>
            </div>
            <div className="border-t pt-4">
              <p className="text-sm text-slate-600 mb-2">Thể loại phổ biến</p>
              {categories.slice(0, 3).map((cat) => (
                <p key={cat.id} className="text-sm text-slate-700">
                  {cat.name}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
