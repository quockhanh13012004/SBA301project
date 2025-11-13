"use client"

import { useState } from "react"
import { mockUsers } from "@/lib/mock-data"
import type { User } from "@/lib/types"

export default function ReadersManagement() {
  const [readers] = useState<User[]>(mockUsers.filter((u) => u.role === "reader"))

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Quản lý người đọc</h1>

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-slate-200">
              <tr className="text-left">
                <th className="pb-3 font-semibold text-slate-900">Họ tên</th>
                <th className="pb-3 font-semibold text-slate-900">Email</th>
                <th className="pb-3 font-semibold text-slate-900">Điện thoại</th>
                <th className="pb-3 font-semibold text-slate-900">Ngày tham gia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {readers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="py-3">{user.fullName}</td>
                  <td className="py-3">{user.email}</td>
                  <td className="py-3">{user.phone}</td>
                  <td className="py-3">{new Date(user.createdAt).toLocaleDateString("vi-VN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
