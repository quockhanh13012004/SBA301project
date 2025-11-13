"use client"

import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-100">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Trang không tìm thấy</h2>
        <p className="text-slate-600 mb-8">Trang bạn đang tìm không tồn tại hoặc đã bị xóa.</p>
        <Link href="/" className="btn-primary inline-block">
          Quay lại trang chủ
        </Link>
      </div>
    </div>
  )
}
