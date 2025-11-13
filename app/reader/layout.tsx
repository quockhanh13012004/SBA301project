"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { storage } from "@/lib/storage"
import ReaderNavbar from "@/components/reader/navbar"

export default function ReaderLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const user = storage.getUser()
    if (!user || user.role !== "reader") {
      router.push("/")
    }
    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Đang tải...</div>
  }

  return (
    <div className="flex flex-col h-screen bg-slate-100">
      <ReaderNavbar />
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-8">{children}</div>
      </div>
    </div>
  )
}
