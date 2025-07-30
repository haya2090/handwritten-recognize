"use client"
import { useState } from "react"
import type React from "react"

interface PredictionFormProps {
  onPredict: (data: any) => void
  isLoading: boolean
}

export default function PredictionForm({ onPredict, isLoading }: PredictionFormProps) {
  const [formData, setFormData] = useState({
    symbol: "AAPL",
    days: 30,
    model: "lstm",
  })

  const popularStocks = [
    { symbol: "AAPL", name: "Apple Inc." },
    { symbol: "GOOGL", name: "Alphabet Inc." },
    { symbol: "MSFT", name: "Microsoft Corp." },
    { symbol: "TSLA", name: "Tesla Inc." },
    { symbol: "AMZN", name: "Amazon.com Inc." },
    { symbol: "NVDA", name: "NVIDIA Corp." },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Generate mock data for demonstration
    const mockHistoricalData = Array.from({ length: 100 }, (_, i) => ({
      date: new Date(Date.now() - (99 - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      price: 150 + Math.sin(i * 0.1) * 20 + Math.random() * 10,
      volume: Math.floor(Math.random() * 1000000) + 500000,
    }))

    const mockPredictions = Array.from({ length: formData.days }, (_, i) => ({
      date: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      predicted: 150 + Math.sin((100 + i) * 0.1) * 20 + Math.random() * 5,
      confidence: 0.85 + Math.random() * 0.1,
    }))

    onPredict({
      symbol: formData.symbol,
      historical: mockHistoricalData,
      predictions: mockPredictions,
      metrics: {
        mse: 2.45,
        rmse: 1.56,
        mae: 1.23,
        r2: 0.89,
      },
    })
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        Stock Prediction
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Stock Symbol */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Stock Symbol</label>
          <select
            value={formData.symbol}
            onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {popularStocks.map((stock) => (
              <option key={stock.symbol} value={stock.symbol} className="bg-slate-800">
                {stock.symbol} - {stock.name}
              </option>
            ))}
          </select>
        </div>

        {/* Prediction Days */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Prediction Period (Days)</label>
          <input
            type="number"
            min="1"
            max="90"
            value={formData.days}
            onChange={(e) => setFormData({ ...formData, days: Number.parseInt(e.target.value) })}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Model Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Model Type</label>
          <select
            value={formData.model}
            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="lstm" className="bg-slate-800">
              LSTM Neural Network
            </option>
            <option value="gru" className="bg-slate-800">
              GRU Neural Network
            </option>
            <option value="transformer" className="bg-slate-800">
              Transformer Model
            </option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"></div>
              Predicting...
            </div>
          ) : (
            "Generate Prediction"
          )}
        </button>
      </form>

      {/* Model Info */}
      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <h3 className="text-sm font-semibold text-blue-300 mb-2">Model Information</h3>
        <ul className="text-xs text-blue-200 space-y-1">
          <li>• LSTM with 50 hidden units</li>
          <li>• 60-day lookback window</li>
          <li>• Dropout regularization (0.2)</li>
          <li>• Adam optimizer</li>
        </ul>
      </div>
    </div>
  )
}
