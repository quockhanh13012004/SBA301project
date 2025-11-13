"use client"

import { useState } from "react"
import { mockBooks, mockCategories } from "@/lib/mock-data"

export default function LibrarianBooksPage() {
  const [books] = useState(mockBooks)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getCategoryName = (id: string) => {
    return mockCategories.find((c) => c.id === id)?.name || "Không xác định"
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Danh sách sách</h1>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm sách..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-base"
        />
      </div>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-slate-200">
              <tr className="text-left">
                <th className="pb-3 font-semibold text-slate-900">Tiêu đề</th>
                <th className="pb-3 font-semibold text-slate-900">Tác giả</th>
                <th className="pb-3 font-semibold text-slate-900">Thể loại</th>
                <th className="pb-3 font-semibold text-slate-900">Khả dụng</th>
                <th className="pb-3 font-semibold text-slate-900">ISBN</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredBooks.map((book) => (
                <tr key={book.id} className="hover:bg-slate-50">
                  <td className="py-3">{book.title}</td>
                  <td className="py-3">{book.author}</td>
                  <td className="py-3">{getCategoryName(book.categoryId)}</td>
                  <td className="py-3">
                    <span
                      className={book.availableCopies > 0 ? "text-green-600 font-medium" : "text-red-600 font-medium"}
                    >
                      {book.availableCopies}/{book.totalCopies}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-slate-600">{book.isbn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
