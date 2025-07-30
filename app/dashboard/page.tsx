"use client"

import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  Brain,
  BarChart3,
  PieChart,
  Target,
  AlertTriangle,
  CheckCircle,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

const portfolioData = [
  { symbol: "AAPL", name: "Apple Inc.", price: 175.43, change: 2.34, changePercent: 1.35, prediction: "BUY" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 2847.63, change: -15.23, changePercent: -0.53, prediction: "HOLD" },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 378.85, change: 5.67, changePercent: 1.52, prediction: "BUY" },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.42, change: -8.91, changePercent: -3.46, prediction: "SELL" },
]

const predictions = [
  { symbol: "NVDA", confidence: 94, direction: "UP", target: 485.2, current: 445.67 },
  { symbol: "AMD", confidence: 87, direction: "DOWN", target: 98.5, current: 105.23 },
  { symbol: "META", confidence: 91, direction: "UP", target: 325.8, current: 298.45 },
]

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-xl bg-black/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">StockPredict AI</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-white">Welcome, {user.firstName}!</span>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                Settings
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-300">Welcome back, {user.firstName}! Here's your portfolio overview.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Portfolio</CardTitle>
              <DollarSign className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">$45,231.89</div>
              <p className="text-xs text-green-400">+20.1% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Active Predictions</CardTitle>
              <Brain className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">12</div>
              <p className="text-xs text-blue-400">3 new this week</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Success Rate</CardTitle>
              <Target className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">89.2%</div>
              <p className="text-xs text-purple-400">+2.1% this month</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Risk Score</CardTitle>
              <Activity className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">Medium</div>
              <p className="text-xs text-yellow-400">Balanced portfolio</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="portfolio" className="space-y-6">
          <TabsList className="bg-white/5 border-white/10">
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-white/10">
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="predictions" className="data-[state=active]:bg-white/10">
              AI Predictions
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-white/10">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white">Your Holdings</CardTitle>
                <CardDescription className="text-gray-300">Current portfolio positions and performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {portfolioData.map((stock) => (
                    <div key={stock.symbol} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                      <div className="flex items-center space-x-4">
                        <div>
                          <div className="font-semibold text-white">{stock.symbol}</div>
                          <div className="text-sm text-gray-400">{stock.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="font-semibold text-white">${stock.price}</div>
                          <div
                            className={`text-sm flex items-center ${
                              stock.change >= 0 ? "text-green-400" : "text-red-400"
                            }`}
                          >
                            {stock.change >= 0 ? (
                              <TrendingUp className="h-3 w-3 mr-1" />
                            ) : (
                              <TrendingDown className="h-3 w-3 mr-1" />
                            )}
                            {stock.change >= 0 ? "+" : ""}
                            {stock.change} ({stock.changePercent}%)
                          </div>
                        </div>
                        <Badge
                          variant={
                            stock.prediction === "BUY"
                              ? "default"
                              : stock.prediction === "SELL"
                                ? "destructive"
                                : "secondary"
                          }
                          className="min-w-[60px] justify-center"
                        >
                          {stock.prediction}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white">AI Predictions</CardTitle>
                <CardDescription className="text-gray-300">
                  Latest predictions from our advanced AI models
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictions.map((prediction) => (
                    <div
                      key={prediction.symbol}
                      className="flex items-center justify-between p-4 rounded-lg bg-white/5"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                          <Brain className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold text-white">{prediction.symbol}</div>
                          <div className="text-sm text-gray-400">Confidence: {prediction.confidence}%</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm text-gray-400">Current: ${prediction.current}</div>
                          <div className="text-sm text-gray-400">Target: ${prediction.target}</div>
                        </div>
                        <Badge
                          variant={prediction.direction === "UP" ? "default" : "destructive"}
                          className="min-w-[60px] justify-center"
                        >
                          {prediction.direction === "UP" ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          )}
                          {prediction.direction}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Performance Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Win Rate</span>
                      <span className="text-green-400 font-semibold">89.2%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Average Return</span>
                      <span className="text-blue-400 font-semibold">+12.4%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Max Drawdown</span>
                      <span className="text-red-400 font-semibold">-5.2%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Sharpe Ratio</span>
                      <span className="text-purple-400 font-semibold">1.84</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <PieChart className="h-5 w-5 mr-2" />
                    Risk Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                        <span className="text-gray-300">Low Risk</span>
                      </div>
                      <span className="text-white">45%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <AlertTriangle className="h-4 w-4 text-yellow-400 mr-2" />
                        <span className="text-gray-300">Medium Risk</span>
                      </div>
                      <span className="text-white">35%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <AlertTriangle className="h-4 w-4 text-red-400 mr-2" />
                        <span className="text-gray-300">High Risk</span>
                      </div>
                      <span className="text-white">20%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
