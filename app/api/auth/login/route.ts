import { NextResponse } from "next/server"
import { mockUsers } from "@/lib/mock-data"

export async function POST(request: Request) {
  const { email, password } = await request.json()

  const user = mockUsers.find((u) => u.email === email && u.password === password)

  if (!user) {
    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 })
  }

  // In production, generate proper JWT token
  const token = `token_${user.id}_${Date.now()}`

  return NextResponse.json({
    success: true,
    data: {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
      token,
    },
  })
}
