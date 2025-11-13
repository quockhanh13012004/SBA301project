import { NextResponse } from "next/server"
import { mockBooks } from "@/lib/mock-data"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const search = searchParams.get("search")

  let books = mockBooks

  if (category && category !== "all") {
    books = books.filter((b) => b.categoryId === category)
  }

  if (search) {
    books = books.filter(
      (b) =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase()) ||
        b.isbn.includes(search),
    )
  }

  return NextResponse.json({ success: true, data: books })
}
