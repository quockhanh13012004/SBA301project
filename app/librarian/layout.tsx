"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { storage } from "@/lib/storage"
import LibrarianSidebar from "@/components/librarian/sidebarcom"

export default function LibrarianLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = storage.getUser()
    if (!user || user.role !== "librarian") {
      router.push("/")
    }
    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Đang tải...</div>
  }

  return (
    <div className="flex h-screen bg-slate-100">
      <LibrarianSidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">{children}</div>
      </div>
    </div>
  )
}
