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
    const timeframe = searchParams.get("timeframe") || "1M"

    // Calculate date range based on timeframe
    const now = new Date()
    const startDate = new Date()

    switch (timeframe) {
      case "1W":
        startDate.setDate(now.getDate() - 7)
        break
      case "1M":
        startDate.setMonth(now.getMonth() - 1)
        break
      case "3M":
        startDate.setMonth(now.getMonth() - 3)
        break
      case "6M":
        startDate.setMonth(now.getMonth() - 6)
        break
      case "1Y":
        startDate.setFullYear(now.getFullYear() - 1)
        break
      default:
        startDate.setMonth(now.getMonth() - 1)
    }

    // Get predictions in timeframe
    const predictions = await Prediction.find({
      userId: user.userId,
      createdAt: { $gte: startDate },
    })

    // Calculate analytics
    const totalPredictions = predictions.length
    const avgAccuracy = predictions.reduce((sum, p) => sum + (p.metrics?.accuracy || 0), 0) / totalPredictions || 0
    const avgRMSE = predictions.reduce((sum, p) => sum + (p.metrics?.rmse || 0), 0) / totalPredictions || 0
    const avgMAE = predictions.reduce((sum, p) => sum + (p.metrics?.mae || 0), 0) / totalPredictions || 0
    const avgR2 = predictions.reduce((sum, p) => sum + (p.metrics?.r2 || 0), 0) / totalPredictions || 0

    // Model performance comparison
    const modelStats = predictions.reduce((acc: any, p) => {
      const model = p.model || "unknown"
      if (!acc[model]) {
        acc[model] = { count: 0, totalAccuracy: 0, totalRMSE: 0 }
      }
      acc[model].count++
      acc[model].totalAccuracy += p.metrics?.accuracy || 0
      acc[model].totalRMSE += p.metrics?.rmse || 0
      return acc
    }, {})

    const modelComparison = Object.entries(modelStats).map(([model, stats]: [string, any]) => ({
      model,
      accuracy: stats.totalAccuracy / stats.count,
      rmse: stats.totalRMSE / stats.count,
      count: stats.count,
    }))

    // Top performing stocks
    const stockStats = predictions.reduce((acc: any, p) => {
      const symbol = p.symbol
      if (!acc[symbol]) {
        acc[symbol] = { count: 0, totalAccuracy: 0, predictions: [] }
      }
      acc[symbol].count++
      acc[symbol].totalAccuracy += p.metrics?.accuracy || 0
      acc[symbol].predictions.push(p)
      return acc
    }, {})

    const topStocks = Object.entries(stockStats)
      .map(([symbol, stats]: [string, any]) => ({
        symbol,
        accuracy: stats.totalAccuracy / stats.count,
        predictions: stats.count,
        avgError: stats.predictions.reduce((sum: number, p: any) => sum + (p.metrics?.mae || 0), 0) / stats.count,
      }))
      .sort((a, b) => b.accuracy - a.accuracy)
      .slice(0, 10)

    return NextResponse.json({
      overview: {
        totalPredictions,
        avgAccuracy: Math.round(avgAccuracy * 100) / 100,
        avgRMSE: Math.round(avgRMSE * 100) / 100,
        avgMAE: Math.round(avgMAE * 100) / 100,
        avgR2: Math.round(avgR2 * 1000) / 1000,
      },
      modelComparison,
      topStocks,
      timeframe,
    })
  } catch (error) {
    console.error("Analytics error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
