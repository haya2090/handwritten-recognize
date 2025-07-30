import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Prediction from "@/models/Prediction"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const symbol = searchParams.get("symbol")

    const query: any = { userId: user.userId }
    if (symbol) {
      query.symbol = symbol.toUpperCase()
    }

    const predictions = await Prediction.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit)
      .select("symbol model days metrics createdAt")

    const total = await Prediction.countDocuments(query)

    return NextResponse.json({
      predictions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("History fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
