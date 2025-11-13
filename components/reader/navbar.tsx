"use client"

import { useRouter } from "next/navigation"
import { storage } from "@/lib/storage"
import Link from "next/link"

export default function ReaderNavbar() {
  const router = useRouter()
  const user = storage.getUser()

  const handleLogout = () => {
    storage.removeUser()
    storage.removeToken()
    router.push("/")
  }

  return (
    <nav className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">📖 Thư viện</h1>
          <p className="text-sm text-slate-300">Cổng Độc Giả</p>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/reader" className="text-slate-100 hover:text-white transition-colors">
            Trang chủ
          </Link>
          <Link href="/reader/my-loans" className="text-slate-100 hover:text-white transition-colors">
            Phiếu mượn của tôi
          </Link>
          <Link href="/reader/my-profile" className="text-slate-100 hover:text-white transition-colors">
            Hồ sơ
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-medium">{user?.fullName}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors"
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </nav>
  )
}
