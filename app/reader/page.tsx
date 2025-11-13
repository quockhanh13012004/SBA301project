"use client"

import { useState } from "react"
import { mockBooks, mockCategories } from "@/lib/mock-data"
import BookCard from "@/components/reader/book-card"

export default function ReaderHomePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("title")

  let filteredBooks = mockBooks

  // Filter by search term
  if (searchTerm) {
    filteredBooks = filteredBooks.filter(
      (book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.isbn.includes(searchTerm),
    )
  }

  // Filter by category
  if (selectedCategory !== "all") {
    filteredBooks = filteredBooks.filter((book) => book.categoryId === selectedCategory)
  }

  // Sort
  if (sortBy === "title") {
    filteredBooks = [...filteredBooks].sort((a, b) => a.title.localeCompare(b.title))
  } else if (sortBy === "author") {
    filteredBooks = [...filteredBooks].sort((a, b) => a.author.localeCompare(b.author))
  } else if (sortBy === "available") {
    filteredBooks = [...filteredBooks].sort((a, b) => b.availableCopies - a.availableCopies)
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-8 mb-8">
        <h1 className="text-4xl font-bold mb-2">Chào mừng đến Thư viện</h1>
        <p className="text-lg text-blue-100">Khám phá hàng ngàn cuốn sách từ nhiều thể loại khác nhau</p>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="space-y-4">
          {/* Search Bar */}
          <div>
            <input
              type="text"
              placeholder="Tìm sách theo tiêu đề, tác giả, hoặc ISBN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-base w-full"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Thể loại</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-base w-full"
              >
                <option value="all">Tất cả thể loại</option>
                {mockCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Sắp xếp</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-base w-full">
                <option value="title">Theo tiêu đề</option>
                <option value="author">Theo tác giả</option>
                <option value="available">Khả dụng nhiều nhất</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Kết quả</label>
              <div className="px-3 py-2 border border-slate-300 rounded-lg bg-slate-50">
                <p className="font-medium text-slate-900">{filteredBooks.length} sách</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Books Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-slate-600">Không tìm thấy sách phù hợp</p>
          <button
            onClick={() => {
              setSearchTerm("")
              setSelectedCategory("all")
            }}
            className="mt-4 btn-primary"
          >
            Xóa bộ lọc
          </button>
        </div>
      )}
    </div>
  )
}
