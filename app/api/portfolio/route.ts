import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Portfolio from "@/models/Portfolio"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    let portfolio = await Portfolio.findOne({ userId: user.userId })

    if (!portfolio) {
      // Create default portfolio
      portfolio = await Portfolio.create({
        userId: user.userId,
        holdings: [],
        watchlist: [],
        totalValue: 0,
        createdAt: new Date(),
      })
    }

    return NextResponse.json({ portfolio })
  } catch (error) {
    console.error("Portfolio fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const { action, symbol, shares, price } = await request.json()

    let portfolio = await Portfolio.findOne({ userId: user.userId })

    if (!portfolio) {
      portfolio = await Portfolio.create({
        userId: user.userId,
        holdings: [],
        watchlist: [],
        totalValue: 0,
      })
    }

    if (action === "buy") {
      const existingHolding = portfolio.holdings.find((h: any) => h.symbol === symbol)

      if (existingHolding) {
        existingHolding.shares += shares
        existingHolding.averagePrice =
          (existingHolding.averagePrice * existingHolding.shares + price * shares) / (existingHolding.shares + shares)
      } else {
        portfolio.holdings.push({
          symbol,
          shares,
          averagePrice: price,
          currentPrice: price,
          addedAt: new Date(),
        })
      }
    } else if (action === "sell") {
      const holdingIndex = portfolio.holdings.findIndex((h: any) => h.symbol === symbol)

      if (holdingIndex !== -1) {
        const holding = portfolio.holdings[holdingIndex]
        if (holding.shares <= shares) {
          portfolio.holdings.splice(holdingIndex, 1)
        } else {
          holding.shares -= shares
        }
      }
    }

    // Recalculate total value
    portfolio.totalValue = portfolio.holdings.reduce(
      (total: number, holding: any) => total + holding.shares * holding.currentPrice,
      0,
    )

    await portfolio.save()

    return NextResponse.json({ portfolio })
  } catch (error) {
    console.error("Portfolio update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
