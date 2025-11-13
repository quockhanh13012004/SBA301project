"use client"

import { useState } from "react"
import { mockCategories } from "@/lib/mock-data"
import type { Category } from "@/lib/types"

export default function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>(mockCategories)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: "", description: "" })

  const handleAddCategory = () => {
    if (!formData.name) {
      alert("Vui lòng nhập tên thể loại")
      return
    }

    if (editingId) {
      setCategories(
        categories.map((c) =>
          c.id === editingId ? { ...c, name: formData.name, description: formData.description } : c,
        ),
      )
      setEditingId(null)
    } else {
      const newCategory: Category = {
        id: String(categories.length + 1),
        name: formData.name,
        description: formData.description,
        createdAt: new Date(),
      }
      setCategories([...categories, newCategory])
    }

    setFormData({ name: "", description: "" })
    setShowForm(false)
  }

  const handleEdit = (category: Category) => {
    setEditingId(category.id)
    setFormData({ name: category.name, description: category.description || "" })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa thể loại này?")) {
      setCategories(categories.filter((c) => c.id !== id))
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Quản lý thể loại</h1>
        <button
          onClick={() => {
            setShowForm(true)
            setEditingId(null)
            setFormData({ name: "", description: "" })
          }}
          className="btn-primary"
        >
          + Thêm thể loại
        </button>
      </div>

      {showForm && (
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4">{editingId ? "Sửa thể loại" : "Thêm thể loại mới"}</h2>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Tên thể loại"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-base"
            />
            <textarea
              placeholder="Mô tả"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-base"
              rows={3}
            />
            <div className="flex gap-2">
              <button onClick={handleAddCategory} className="btn-primary flex-1">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="card">
            <h3 className="text-lg font-bold text-slate-900 mb-2">{category.name}</h3>
            <p className="text-slate-600 text-sm mb-4">{category.description}</p>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(category)} className="flex-1 btn-secondary text-sm">
                Sửa
              </button>
              <button
                onClick={() => handleDelete(category.id)}
                className="flex-1 px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 font-medium text-sm transition-colors"
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
