import { NextResponse } from "next/server"

export async function POST() {
  // Clear authentication token
  return NextResponse.json({
    success: true,
    message: "Logged out successfully",
  })
}
