"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { storage } from "@/lib/storage"

export default function LibrarianSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    storage.removeUser()
    storage.removeToken()
    router.push("/")
  }

  const menuItems = [
    { href: "/librarian", label: "Dashboard", icon: "📊" },
    { href: "/librarian/loans", label: "Phiếu mượn", icon: "📝" },
    { href: "/librarian/cards", label: "Thẻ độc giả", icon: "🎫" },
    { href: "/librarian/books", label: "Quản lý Sách", icon: "📚" },
    { href: "/librarian/returns", label: "Trả sách", icon: "↩️" },
  ]

  return (
    <div className="w-64 bg-gradient-to-b from-purple-900 to-purple-800 text-white h-screen flex flex-col shadow-lg">
      <div className="p-6 border-b border-purple-700">
        <h1 className="text-2xl font-bold">📚 Thư viện</h1>
        <p className="text-purple-200 text-sm mt-1">Nhân viên</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              pathname === item.href ? "bg-purple-500 text-white" : "text-purple-100 hover:bg-purple-700"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-purple-700">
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
