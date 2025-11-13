"use client"

import { useState } from "react"
import { mockUsers } from "@/lib/mock-data"
import type { User } from "@/lib/types"

export default function StaffManagement() {
  const [staff, setStaff] = useState<User[]>(mockUsers.filter((u) => u.role === "librarian"))
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  })

  const handleAddStaff = () => {
    if (!formData.fullName || !formData.email) {
      alert("Vui lòng điền đầy đủ thông tin")
      return
    }

    if (editingId) {
      setStaff(staff.map((s) => (s.id === editingId ? { ...s, ...formData, updatedAt: new Date() } : s)))
      setEditingId(null)
    } else {
      const newStaff: User = {
        id: String(staff.length + 1),
        ...formData,
        password: "default123",
        role: "librarian",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setStaff([...staff, newStaff])
    }

    setFormData({ fullName: "", email: "", phone: "", address: "" })
    setShowForm(false)
  }

  const handleEdit = (user: User) => {
    setEditingId(user.id)
    setFormData({
      fullName: user.fullName,
      email: user.email,
      phone: user.phone || "",
      address: user.address || "",
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa nhân viên này?")) {
      setStaff(staff.filter((s) => s.id !== id))
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Quản lý nhân viên</h1>
        <button
          onClick={() => {
            setShowForm(true)
            setEditingId(null)
            setFormData({ fullName: "", email: "", phone: "", address: "" })
          }}
          className="btn-primary"
        >
          + Thêm nhân viên
        </button>
      </div>

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? "Sửa nhân viên" : "Thêm nhân viên mới"}</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Họ tên"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="input-base col-span-2"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input-base"
            />
            <input
              type="tel"
              placeholder="Điện thoại"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="input-base"
            />
            <textarea
              placeholder="Địa chỉ"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="input-base col-span-2"
              rows={2}
            />
            <div className="col-span-2 flex gap-2">
              <button onClick={handleAddStaff} className="btn-primary flex-1">
                {editingId ? "Cập nhật" : "Thêm"}
              </button>
              <button
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                }}
                className="btn-secondary flex-1"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-slate-200">
              <tr className="text-left">
                <th className="pb-3 font-semibold text-slate-900">Họ tên</th>
                <th className="pb-3 font-semibold text-slate-900">Email</th>
                <th className="pb-3 font-semibold text-slate-900">Điện thoại</th>
                <th className="pb-3 font-semibold text-slate-900">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {staff.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50">
                  <td className="py-3">{user.fullName}</td>
                  <td className="py-3">{user.email}</td>
                  <td className="py-3">{user.phone}</td>
                  <td className="py-3">
                    <button onClick={() => handleEdit(user)} className="text-blue-600 hover:underline mr-4 text-sm">
                      Sửa
                    </button>
                    <button onClick={() => handleDelete(user.id)} className="text-red-600 hover:underline text-sm">
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
