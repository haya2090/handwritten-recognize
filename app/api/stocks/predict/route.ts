import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Prediction from "@/models/Prediction"
import { verifyAuth } from "@/lib/auth"

// Mock prediction function - in real app, this would call your ML model
async function generatePrediction(symbol: string, days: number, model: string) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Generate mock historical data
  const historical = Array.from({ length: 100 }, (_, i) => ({
    date: new Date(Date.now() - (99 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    price: 150 + Math.sin(i * 0.1) * 20 + Math.random() * 10,
    volume: Math.floor(Math.random() * 1000000) + 500000,
  }))

  // Generate mock predictions
  const predictions = Array.from({ length: days }, (_, i) => ({
    date: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    predicted: 150 + Math.sin((100 + i) * 0.1) * 20 + Math.random() * 5,
    confidence: 0.85 + Math.random() * 0.1,
    high: 0,
    low: 0,
  }))

  // Calculate high/low based on confidence
  predictions.forEach((pred) => {
    const variance = (1 - pred.confidence) * pred.predicted * 0.1
    pred.high = pred.predicted + variance
    pred.low = pred.predicted - variance
  })

  return {
    symbol,
    historical,
    predictions,
    model,
    metrics: {
      mse: 2.45,
      rmse: 1.56,
      mae: 1.23,
      r2: 0.89,
      accuracy: 87.3 + Math.random() * 5,
    },
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const { symbol, days, model } = await request.json()

    // Validate input
    if (!symbol || !days || !model) {
      return NextResponse.json({ error: "Symbol, days, and model are required" }, { status: 400 })
    }

    // Generate prediction
    const predictionData = await generatePrediction(symbol, days, model)

    // Save prediction to database
    const prediction = await Prediction.create({
      userId: user.userId,
      symbol,
      model,
      days,
      predictions: predictionData.predictions,
      metrics: predictionData.metrics,
      createdAt: new Date(),
    })

    return NextResponse.json({
      ...predictionData,
      id: prediction._id,
    })
  } catch (error) {
    console.error("Prediction error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
