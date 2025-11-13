"use client"

import { useState } from "react"
import { mockBooks, mockCategories } from "@/lib/mock-data"
import type { Book } from "@/lib/types"

export default function BooksManagement() {
  const [books, setBooks] = useState<Book[]>(mockBooks)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    categoryId: "1",
    totalCopies: 0,
    availableCopies: 0,
    description: "",
  })

  const handleAddBook = () => {
    if (!formData.title || !formData.author) {
      alert("Vui lòng điền đầy đủ thông tin")
      return
    }

    if (editingId) {
      setBooks(books.map((b) => (b.id === editingId ? { ...b, ...formData, updatedAt: new Date() } : b)))
      setEditingId(null)
    } else {
      const newBook: Book = {
        id: String(books.length + 1),
        ...formData,
        totalCopies: Number(formData.totalCopies),
        availableCopies: Number(formData.availableCopies),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setBooks([...books, newBook])
    }

    setFormData({
      title: "",
      author: "",
      isbn: "",
      categoryId: "1",
      totalCopies: 0,
      availableCopies: 0,
      description: "",
    })
    setShowForm(false)
  }

  const handleEdit = (book: Book) => {
    setEditingId(book.id)
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      categoryId: book.categoryId,
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
      description: book.description || "",
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa sách này?")) {
      setBooks(books.filter((b) => b.id !== id))
    }
  }

  const getCategoryName = (id: string) => {
    return mockCategories.find((c) => c.id === id)?.name || "Không xác định"
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Quản lý sách</h1>
        <button
          onClick={() => {
            setShowForm(true)
            setEditingId(null)
            setFormData({
              title: "",
              author: "",
              isbn: "",
              categoryId: "1",
              totalCopies: 0,
              availableCopies: 0,
              description: "",
            })
          }}
          className="btn-primary"
        >
          + Thêm sách
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? "Sửa sách" : "Thêm sách mới"}</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Tiêu đề"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input-base col-span-2"
            />
            <input
              type="text"
              placeholder="Tác giả"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="input-base"
            />
            <input
              type="text"
              placeholder="ISBN"
              value={formData.isbn}
              onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
              className="input-base"
            />
            <select
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className="input-base"
            >
              {mockCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Tổng bản sao"
              value={formData.totalCopies}
              onChange={(e) => setFormData({ ...formData, totalCopies: Number.parseInt(e.target.value) })}
              className="input-base"
            />
            <input
              type="number"
              placeholder="Bản sao khả dụng"
              value={formData.availableCopies}
              onChange={(e) => setFormData({ ...formData, availableCopies: Number.parseInt(e.target.value) })}
              className="input-base"
            />
            <textarea
              placeholder="Mô tả"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-base col-span-2"
              rows={3}
            />
            <div className="col-span-2 flex gap-2">
              <button onClick={handleAddBook} className="btn-primary flex-1">
                {editingId ? "Cập nhật" : "Thêm"}
              </button>
              <button
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                }}
                className="btn-secondary flex-1"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Books List */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-slate-200">
              <tr className="text-left">
                <th className="pb-3 font-semibold text-slate-900">Tiêu đề</th>
                <th className="pb-3 font-semibold text-slate-900">Tác giả</th>
                <th className="pb-3 font-semibold text-slate-900">Thể loại</th>
                <th className="pb-3 font-semibold text-slate-900">Khả dụng</th>
                <th className="pb-3 font-semibold text-slate-900">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {books.map((book) => (
                <tr key={book.id} className="hover:bg-slate-50">
                  <td className="py-3">{book.title}</td>
                  <td className="py-3">{book.author}</td>
                  <td className="py-3">{getCategoryName(book.categoryId)}</td>
                  <td className="py-3">
                    <span className={book.availableCopies > 0 ? "text-green-600" : "text-red-600"}>
                      {book.availableCopies}/{book.totalCopies}
                    </span>
                  </td>
                  <td className="py-3">
                    <button onClick={() => handleEdit(book)} className="text-blue-600 hover:underline mr-4 text-sm">
                      Sửa
                    </button>
                    <button onClick={() => handleDelete(book.id)} className="text-red-600 hover:underline text-sm">
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
