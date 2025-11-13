"use client"

import { useState } from "react"
import type { Book } from "@/lib/types"
import { mockCategories } from "@/lib/mock-data"

export default function BookCard({ book }: { book: Book }) {
  const [showDetails, setShowDetails] = useState(false)

  const getCategoryName = (id: string) => {
    return mockCategories.find((c) => c.id === id)?.name || "Không xác định"
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
        {/* Book Cover Placeholder */}
        <div className="bg-gradient-to-br from-blue-400 to-indigo-500 h-40 flex items-center justify-center text-white text-center p-4">
          <div>
            <div className="text-4xl mb-2">📚</div>
            <p className="text-sm font-semibold line-clamp-2">{book.title}</p>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-bold text-slate-900 line-clamp-2 mb-1">{book.title}</h3>
          <p className="text-sm text-slate-600 mb-2">{book.author}</p>

          <div className="mb-3 pb-3 border-b border-slate-200">
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
              {getCategoryName(book.categoryId)}
            </span>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-slate-700">Khả dụng:</span>
              <span className={`text-sm font-bold ${book.availableCopies > 0 ? "text-green-600" : "text-red-600"}`}>
                {book.availableCopies}/{book.totalCopies}
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${(book.availableCopies / book.totalCopies) * 100}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={() => setShowDetails(true)}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
          >
            Xem chi tiết
          </button>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">{book.title}</h2>
                <p className="text-lg text-slate-600">{book.author}</p>
              </div>
              <button onClick={() => setShowDetails(false)} className="text-2xl text-slate-500 hover:text-slate-700">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Thể loại</p>
                <p className="font-medium">{getCategoryName(book.categoryId)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Tác giả</p>
                <p className="font-medium">{book.author}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">ISBN</p>
                <p className="font-medium font-mono">{book.isbn}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Năm xuất bản</p>
                <p className="font-medium">{book.publicationYear}</p>
              </div>
              {book.publisher && (
                <div>
                  <p className="text-sm text-slate-600 mb-1">Nhà xuất bản</p>
                  <p className="font-medium">{book.publisher}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-slate-600 mb-1">Tình trạng</p>
                <p className={`font-medium ${book.availableCopies > 0 ? "text-green-600" : "text-red-600"}`}>
                  {book.availableCopies > 0 ? "Có sẵn" : "Hết"}
                </p>
              </div>
            </div>

            {book.description && (
              <div className="mb-6">
                <p className="text-sm text-slate-600 mb-2">Mô tả</p>
                <p className="text-slate-700">{book.description}</p>
              </div>
            )}

            <div className="mb-6 p-4 bg-slate-100 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-slate-900">Bản sao khả dụng:</span>
                <span className="text-2xl font-bold text-blue-600">
                  {book.availableCopies}/{book.totalCopies}
                </span>
              </div>
              <div className="w-full bg-slate-300 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full"
                  style={{ width: `${(book.availableCopies / book.totalCopies) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex gap-3">
              {book.availableCopies > 0 ? (
                <>
                  <button
                    onClick={() => {
                      alert("Vui lòng liên hệ với nhân viên thư viện để mượn sách này")
                      setShowDetails(false)
                    }}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Mượn sách
                  </button>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="flex-1 px-4 py-2 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 font-medium"
                  >
                    Đóng
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      alert("Sách đã hết. Vui lòng thử lại sau hoặc chọn sách khác")
                      setShowDetails(false)
                    }}
                    className="flex-1 px-4 py-2 bg-gray-400 text-white rounded-lg cursor-not-allowed font-medium"
                    disabled
                  >
                    Hết sách
                  </button>
                  <button
                    onClick={() => setShowDetails(false)}
                    className="flex-1 px-4 py-2 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 font-medium"
                  >
                    Đóng
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
