"use client"

import { useRouter } from "next/navigation"
import { storage } from "@/lib/storage"
import Link from "next/link"

export default function Sidebar() {
  const router = useRouter()
  const user = storage.getUser()

  const handleLogout = () => {
    storage.removeUser()
    storage.removeToken()
    router.push("/")
  }

  const menuItems = [
    { label: "Bảng điều khiển", href: "/admin", icon: "📊" },
    { label: "Quản lý sách", href: "/admin/books", icon: "📚" },
    { label: "Quản lý thể loại", href: "/admin/categories", icon: "🏷️" },
    { label: "Quản lý nhân viên", href: "/admin/staff", icon: "👥" },
    { label: "Quản lý người đọc", href: "/admin/readers", icon: "👤" },
  ]

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">📖 Thư viện</h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-100"
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-slate-700">
        <div className="mb-4">
          <p className="text-sm text-slate-400">Đăng nhập với tư cách</p>
          <p className="font-medium">{user?.fullName}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors"
        >
          Đăng xuất
        </button>
      </div>
    </div>
  )
}
