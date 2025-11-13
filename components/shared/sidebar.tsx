"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarItem {
  label: string
  href: string
  icon: string
}

interface SidebarProps {
  items: SidebarItem[]
}

export function Sidebar({ items }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="bg-gray-900 text-white w-64 min-h-screen p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">📚 Thư viện</h2>
        <p className="text-gray-400 text-sm mt-1">Hệ thống quản lý</p>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
