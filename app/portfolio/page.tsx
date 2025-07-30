"use client"
import { useState } from "react"

export default function PortfolioPage() {
  const [selectedTab, setSelectedTab] = useState("overview")

  const portfolioData = {
    totalValue: 125430.5,
    dailyChange: 2340.25,
    dailyChangePercent: 1.9,
    totalReturn: 15430.5,
    totalReturnPercent: 14.0,
  }

  const holdings = [
    { symbol: "AAPL", shares: 50, currentPrice: 185.5, totalValue: 9275, change: 2.3, prediction: 192.3 },
    { symbol: "MSFT", shares: 30, currentPrice: 412.8, totalValue: 12384, change: -0.8, prediction: 425.6 },
    { symbol: "GOOGL", shares: 25, currentPrice: 142.3, totalValue: 3557.5, change: 1.5, prediction: 148.9 },
    { symbol: "TSLA", shares: 40, currentPrice: 248.9, totalValue: 9956, change: -3.2, prediction: 235.4 },
    { symbol: "NVDA", shares: 20, currentPrice: 875.2, totalValue: 17504, change: 4.1, prediction: 920.8 },
  ]

  const watchlist = [
    { symbol: "AMZN", currentPrice: 155.3, change: 1.2, prediction: 162.4, confidence: 0.87 },
    { symbol: "META", currentPrice: 498.2, change: -1.5, prediction: 485.6, confidence: 0.82 },
    { symbol: "NFLX", currentPrice: 485.9, change: 0.8, prediction: 495.3, confidence: 0.79 },
  ]

  const tabs = [
    { id: "overview", name: "Overview" },
    { id: "holdings", name: "Holdings" },
    { id: "watchlist", name: "Watchlist" },
    { id: "predictions", name: "Predictions" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pt-20">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">Portfolio Tracker</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Track your investments with AI-powered predictions and insights
          </p>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="metric-card">
            <div className="text-2xl font-bold text-green-400">${portfolioData.totalValue.toLocaleString()}</div>
            <div className="text-sm text-gray-400">Total Portfolio Value</div>
          </div>
          <div className="metric-card">
            <div className={`text-2xl font-bold ${portfolioData.dailyChange >= 0 ? "text-green-400" : "text-red-400"}`}>
              ${Math.abs(portfolioData.dailyChange).toLocaleString()}
            </div>
            <div className="text-sm text-gray-400">
              Daily Change ({portfolioData.dailyChangePercent >= 0 ? "+" : ""}
              {portfolioData.dailyChangePercent}%)
            </div>
          </div>
          <div className="metric-card">
            <div className="text-2xl font-bold text-blue-400">${portfolioData.totalReturn.toLocaleString()}</div>
            <div className="text-sm text-gray-400">Total Return (+{portfolioData.totalReturnPercent}%)</div>
          </div>
          <div className="metric-card">
            <div className="text-2xl font-bold text-purple-400">5</div>
            <div className="text-sm text-gray-400">Active Positions</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/5 rounded-lg p-1 border border-white/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-6 py-2 rounded-md transition-all ${
                  selectedTab === tab.id ? "bg-blue-500 text-white" : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {selectedTab === "overview" && (
          <div className="space-y-8">
            {/* Portfolio Chart */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Portfolio Performance</h3>
              <div className="h-64 bg-slate-800/50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">📈</div>
                  <p className="text-gray-400">Portfolio performance chart</p>
                  <p className="text-sm text-gray-500">+14.0% total return</p>
                </div>
              </div>
            </div>

            {/* Asset Allocation */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Asset Allocation</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {holdings.map((holding) => (
                  <div key={holding.symbol} className="text-center">
                    <div className="text-lg font-bold">{holding.symbol}</div>
                    <div className="text-sm text-gray-400">${holding.totalValue.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">
                      {((holding.totalValue / portfolioData.totalValue) * 100).toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedTab === "holdings" && (
          <div className="card">
            <h3 className="text-xl font-bold mb-6">Current Holdings</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4">Symbol</th>
                    <th className="text-left py-3 px-4">Shares</th>
                    <th className="text-left py-3 px-4">Current Price</th>
                    <th className="text-left py-3 px-4">Total Value</th>
                    <th className="text-left py-3 px-4">Change</th>
                    <th className="text-left py-3 px-4">AI Prediction</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((holding) => (
                    <tr key={holding.symbol} className="border-b border-white/5 hover:bg-white/5">
                      <td className="py-3 px-4 font-bold">{holding.symbol}</td>
                      <td className="py-3 px-4">{holding.shares}</td>
                      <td className="py-3 px-4">${holding.currentPrice}</td>
                      <td className="py-3 px-4">${holding.totalValue.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className={holding.change >= 0 ? "text-green-400" : "text-red-400"}>
                          {holding.change >= 0 ? "+" : ""}
                          {holding.change}%
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-blue-400">${holding.prediction}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedTab === "watchlist" && (
          <div className="card">
            <h3 className="text-xl font-bold mb-6">Watchlist</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {watchlist.map((stock) => (
                <div key={stock.symbol} className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg">{stock.symbol}</h4>
                    <span className={`text-sm ${stock.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                      {stock.change >= 0 ? "+" : ""}
                      {stock.change}%
                    </span>
                  </div>
                  <div className="text-xl font-bold mb-2">${stock.currentPrice}</div>
                  <div className="text-sm text-gray-400 mb-2">
                    Prediction: <span className="text-blue-400">${stock.prediction}</span>
                  </div>
                  <div className="text-xs text-gray-500">Confidence: {(stock.confidence * 100).toFixed(0)}%</div>
                  <button className="w-full mt-3 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded transition-colors">
                    Add to Portfolio
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedTab === "predictions" && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-bold mb-6">AI Predictions for Your Holdings</h3>
              <div className="space-y-4">
                {holdings.map((holding) => (
                  <div key={holding.symbol} className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-lg">{holding.symbol}</h4>
                        <p className="text-sm text-gray-400">Current: ${holding.currentPrice}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-blue-400">${holding.prediction}</div>
                        <div className="text-sm text-gray-400">
                          {(((holding.prediction - holding.currentPrice) / holding.currentPrice) * 100).toFixed(1)}%
                          potential
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
