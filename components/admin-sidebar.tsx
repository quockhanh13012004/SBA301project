"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { storage } from "@/lib/storage"

export default function AdminSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    storage.removeUser()
    storage.removeToken()
    router.push("/")
  }

  const menuItems = [
    { href: "/admin", label: "Dashboard", icon: "📊" },
    { href: "/admin/books", label: "Quản lý Sách", icon: "📚" },
    { href: "/admin/categories", label: "Quản lý Thể loại", icon: "🏷️" },
    { href: "/admin/staff", label: "Quản lý Nhân viên", icon: "👥" },
    { href: "/admin/readers", label: "Quản lý Độc giả", icon: "👤" },
  ]

  return (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white h-screen flex flex-col shadow-lg">
      <div className="p-6 border-b border-blue-700">
        <h1 className="text-2xl font-bold">📚 Thư viện</h1>
        <p className="text-blue-200 text-sm mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              pathname === item.href ? "bg-blue-500 text-white" : "text-blue-100 hover:bg-blue-700"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-blue-700">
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
