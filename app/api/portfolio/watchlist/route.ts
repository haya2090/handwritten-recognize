import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Portfolio from "@/models/Portfolio"
import { verifyAuth } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const { symbol, action } = await request.json()

    let portfolio = await Portfolio.findOne({ userId: user.userId })

    if (!portfolio) {
      portfolio = await Portfolio.create({
        userId: user.userId,
        holdings: [],
        watchlist: [],
        totalValue: 0,
      })
    }

    if (action === "add") {
      if (!portfolio.watchlist.includes(symbol)) {
        portfolio.watchlist.push(symbol)
      }
    } else if (action === "remove") {
      portfolio.watchlist = portfolio.watchlist.filter((s: string) => s !== symbol)
    }

    await portfolio.save()

    return NextResponse.json({ watchlist: portfolio.watchlist })
  } catch (error) {
    console.error("Watchlist update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
