"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { storage } from "@/lib/storage"
import { mockUsers } from "@/lib/mock-data"

export default function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState("admin@library.com")
  const [password, setPassword] = useState("admin123")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const user = mockUsers.find((u) => u.email === email && u.password === password)

      if (!user) {
        setError("Email hoặc mật khẩu không đúng")
        setIsLoading(false)
        return
      }

      storage.setUser({
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      })

      if (user.role === "admin") {
        router.push("/admin")
      } else if (user.role === "librarian") {
        router.push("/librarian")
      } else {
        router.push("/reader")
      }
    } catch (err) {
      setError("Đã xảy ra lỗi. Vui lòng thử lại.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Thư viện</h1>
            <p className="text-slate-600">Hệ thống quản lý thư viện</p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-base"
                placeholder="admin@library.com"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-base"
                placeholder="••••••••"
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-700 font-medium mb-2">Tài khoản demo:</p>
            <div className="text-xs text-blue-600 space-y-1">
              <p>
                <strong>Admin:</strong> admin@library.com / admin123
              </p>
              <p>
                <strong>Librarian:</strong> librarian@library.com / lib123
              </p>
              <p>
                <strong>Reader:</strong> reader@library.com / reader123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
