"use client"
import { useState } from "react"

export default function AnalyticsPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1M")
  const [selectedMetric, setSelectedMetric] = useState("accuracy")

  const timeframes = ["1W", "1M", "3M", "6M", "1Y"]
  const metrics = [
    { id: "accuracy", name: "Prediction Accuracy", value: "89.3%", change: "+2.1%" },
    { id: "rmse", name: "RMSE", value: "2.45", change: "-0.3" },
    { id: "mae", name: "MAE", value: "1.23", change: "-0.1" },
    { id: "r2", name: "R² Score", value: "0.891", change: "+0.02" },
  ]

  const topPerformingStocks = [
    { symbol: "AAPL", accuracy: 92.1, predictions: 156, avgError: 1.2 },
    { symbol: "MSFT", accuracy: 90.8, predictions: 143, avgError: 1.4 },
    { symbol: "GOOGL", accuracy: 89.5, predictions: 128, avgError: 1.6 },
    { symbol: "TSLA", accuracy: 85.2, predictions: 167, avgError: 2.1 },
    { symbol: "NVDA", accuracy: 88.9, predictions: 134, avgError: 1.8 },
  ]

  const modelComparison = [
    { model: "LSTM", accuracy: 89.3, speed: "Fast", memory: "High" },
    { model: "GRU", accuracy: 87.1, speed: "Very Fast", memory: "Medium" },
    { model: "Transformer", accuracy: 91.7, speed: "Medium", memory: "Very High" },
    { model: "Hybrid", accuracy: 90.5, speed: "Medium", memory: "High" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pt-20">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">Analytics Dashboard</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive analysis of model performance and prediction accuracy
          </p>
        </div>

        {/* Timeframe Selector */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/5 rounded-lg p-1 border border-white/10">
            {timeframes.map((timeframe) => (
              <button
                key={timeframe}
                onClick={() => setSelectedTimeframe(timeframe)}
                className={`px-4 py-2 rounded-md transition-all ${
                  selectedTimeframe === timeframe
                    ? "bg-blue-500 text-white"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {timeframe}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric) => (
            <div key={metric.id} className="metric-card">
              <div className="text-2xl font-bold gradient-text">{metric.value}</div>
              <div className="text-sm text-gray-400 mb-2">{metric.name}</div>
              <div className={`text-xs ${metric.change.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                {metric.change} vs last period
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Accuracy Trend */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">Accuracy Trend</h3>
            <div className="h-64 bg-slate-800/50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📈</div>
                <p className="text-gray-400">Interactive accuracy chart would go here</p>
                <p className="text-sm text-gray-500">Showing {selectedTimeframe} performance</p>
              </div>
            </div>
          </div>

          {/* Error Distribution */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">Error Distribution</h3>
            <div className="h-64 bg-slate-800/50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📊</div>
                <p className="text-gray-400">Error distribution histogram</p>
                <p className="text-sm text-gray-500">RMSE: 2.45, MAE: 1.23</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Performing Stocks */}
        <div className="card mb-12">
          <h3 className="text-xl font-bold mb-6">Top Performing Stocks</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4">Symbol</th>
                  <th className="text-left py-3 px-4">Accuracy</th>
                  <th className="text-left py-3 px-4">Predictions</th>
                  <th className="text-left py-3 px-4">Avg Error</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {topPerformingStocks.map((stock, index) => (
                  <tr key={stock.symbol} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-3 px-4 font-bold">{stock.symbol}</td>
                    <td className="py-3 px-4">
                      <span className="text-green-400">{stock.accuracy}%</span>
                    </td>
                    <td className="py-3 px-4">{stock.predictions}</td>
                    <td className="py-3 px-4">{stock.avgError}%</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs">Excellent</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Model Comparison */}
        <div className="card mb-12">
          <h3 className="text-xl font-bold mb-6">Model Performance Comparison</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {modelComparison.map((model) => (
              <div key={model.model} className="bg-white/5 rounded-lg p-4 border border-white/10">
                <h4 className="font-bold text-lg mb-3">{model.model}</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Accuracy:</span>
                    <span className="text-green-400">{model.accuracy}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Speed:</span>
                    <span className="text-blue-400">{model.speed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Memory:</span>
                    <span className="text-purple-400">{model.memory}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-lg font-bold mb-2">Best Performance</h3>
            <p className="text-gray-300 text-sm">
              AAPL shows highest prediction accuracy at 92.1% with lowest average error
            </p>
          </div>
          <div className="card">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="text-lg font-bold mb-2">Trending Up</h3>
            <p className="text-gray-300 text-sm">Overall model accuracy improved by 2.1% compared to last month</p>
          </div>
          <div className="card">
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="text-lg font-bold mb-2">Key Insight</h3>
            <p className="text-gray-300 text-sm">
              Transformer model shows best accuracy but requires more computational resources
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
