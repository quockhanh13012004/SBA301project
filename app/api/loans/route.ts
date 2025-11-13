import { NextResponse } from "next/server"
import { mockLoanRecords } from "@/lib/mock-data"

export async function GET() {
  return NextResponse.json({ success: true, data: mockLoanRecords })
}

export async function POST(request: Request) {
  const body = await request.json()

  // In production, save to database
  // For now, just validate and return success
  if (!body.cardId || !body.items || body.items.length === 0) {
    return NextResponse.json({ success: false, error: "Invalid loan data" }, { status: 400 })
  }

  return NextResponse.json({
    success: true,
    data: { id: String(mockLoanRecords.length + 1), ...body },
    message: "Loan created successfully",
  })
}
