"use client"
import { useEffect, useRef } from "react"

interface StockChartProps {
  stockData: any
  predictions: any
  isLoading: boolean
}

export default function StockChart({ stockData, predictions, isLoading }: StockChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!stockData || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2)

    const width = canvas.offsetWidth
    const height = canvas.offsetHeight
    const padding = 40

    // Clear canvas
    ctx.fillStyle = "rgba(15, 23, 42, 0.8)"
    ctx.fillRect(0, 0, width, height)

    // Get price range
    const allPrices = [
      ...stockData.map((d: any) => d.price),
      ...(predictions ? predictions.map((p: any) => p.predicted) : []),
    ]
    const minPrice = Math.min(...allPrices) * 0.95
    const maxPrice = Math.max(...allPrices) * 1.05

    // Helper functions
    const getX = (index: number, total: number) => padding + (index / (total - 1)) * (width - 2 * padding)

    const getY = (price: number) =>
      height - padding - ((price - minPrice) / (maxPrice - minPrice)) * (height - 2 * padding)

    // Draw grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
    ctx.lineWidth = 1
    for (let i = 0; i <= 5; i++) {
      const y = padding + (i / 5) * (height - 2 * padding)
      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(width - padding, y)
      ctx.stroke()
    }

    // Draw historical data
    ctx.strokeStyle = "#3b82f6"
    ctx.lineWidth = 2
    ctx.beginPath()
    stockData.forEach((point: any, index: number) => {
      const x = getX(index, stockData.length)
      const y = getY(point.price)
      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })
    ctx.stroke()

    // Draw predictions if available
    if (predictions) {
      ctx.strokeStyle = "#f59e0b"
      ctx.lineWidth = 2
      ctx.setLineDash([5, 5])
      ctx.beginPath()

      // Connect last historical point to first prediction
      const lastHistorical = stockData[stockData.length - 1]
      const lastX = getX(stockData.length - 1, stockData.length + predictions.length)
      const lastY = getY(lastHistorical.price)
      ctx.moveTo(lastX, lastY)

      predictions.forEach((point: any, index: number) => {
        const x = getX(stockData.length + index, stockData.length + predictions.length)
        const y = getY(point.predicted)
        ctx.lineTo(x, y)
      })
      ctx.stroke()
      ctx.setLineDash([])

      // Draw confidence bands
      ctx.fillStyle = "rgba(245, 158, 11, 0.1)"
      ctx.beginPath()
      predictions.forEach((point: any, index: number) => {
        const x = getX(stockData.length + index, stockData.length + predictions.length)
        const upperY = getY(point.predicted * (1 + (1 - point.confidence) * 0.1))
        if (index === 0) ctx.moveTo(x, upperY)
        else ctx.lineTo(x, upperY)
      })
      for (let i = predictions.length - 1; i >= 0; i--) {
        const x = getX(stockData.length + i, stockData.length + predictions.length)
        const lowerY = getY(predictions[i].predicted * (1 - (1 - predictions[i].confidence) * 0.1))
        ctx.lineTo(x, lowerY)
      }
      ctx.closePath()
      ctx.fill()
    }

    // Draw labels
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)"
    ctx.font = "12px sans-serif"
    ctx.textAlign = "right"
    for (let i = 0; i <= 5; i++) {
      const price = minPrice + (i / 5) * (maxPrice - minPrice)
      const y = height - padding - (i / 5) * (height - 2 * padding)
      ctx.fillText(`$${price.toFixed(2)}`, padding - 10, y + 4)
    }
  }, [stockData, predictions])

  if (isLoading) {
    return (
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Training model and generating predictions...</p>
        </div>
      </div>
    )
  }

  if (!stockData) {
    return (
      <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📈</div>
          <p className="text-gray-400">Select a stock and generate predictions to view the chart</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold">Stock Price Chart</h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
            <span className="text-gray-300">Historical</span>
          </div>
          {predictions && (
            <div className="flex items-center">
              <div className="w-3 h-3 bg-orange-500 rounded mr-2"></div>
              <span className="text-gray-300">Predicted</span>
            </div>
          )}
        </div>
      </div>
      <canvas ref={canvasRef} className="w-full h-80 rounded-lg" style={{ background: "rgba(15, 23, 42, 0.5)" }} />
    </div>
  )
}
