"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Zap, Shield, BarChart3, Clock, Target, TrendingUp, Database, Cpu } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Advanced Neural Networks",
    description: "LSTM, GRU, and Transformer models trained on years of market data for superior prediction accuracy.",
    badge: "AI-Powered",
    color: "text-blue-500",
  },
  {
    icon: Zap,
    title: "Real-time Predictions",
    description:
      "Get instant stock predictions with sub-second latency using our high-performance computing infrastructure.",
    badge: "Lightning Fast",
    color: "text-yellow-500",
  },
  {
    icon: Target,
    title: "95% Accuracy Rate",
    description: "Achieve institutional-grade prediction accuracy with confidence intervals and risk assessments.",
    badge: "Proven Results",
    color: "text-green-500",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and security protocols protect your data and trading strategies.",
    badge: "Secure",
    color: "text-purple-500",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Comprehensive market analysis with technical indicators, sentiment analysis, and risk metrics.",
    badge: "Professional",
    color: "text-orange-500",
  },
  {
    icon: Database,
    title: "Multi-source Data",
    description:
      "Aggregate data from multiple exchanges, news sources, and economic indicators for complete market view.",
    badge: "Comprehensive",
    color: "text-cyan-500",
  },
  {
    icon: Clock,
    title: "24/7 Monitoring",
    description:
      "Continuous market monitoring with automated alerts for significant price movements and opportunities.",
    badge: "Always On",
    color: "text-red-500",
  },
  {
    icon: TrendingUp,
    title: "Portfolio Optimization",
    description:
      "AI-driven portfolio recommendations and risk management strategies tailored to your investment goals.",
    badge: "Smart Investing",
    color: "text-indigo-500",
  },
  {
    icon: Cpu,
    title: "Custom Models",
    description: "Train custom prediction models on your specific trading strategies and market preferences.",
    badge: "Personalized",
    color: "text-pink-500",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Powerful Features for <span className="gradient-text">Smart Trading</span>
            </h2>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Everything you need to make informed investment decisions with AI-powered insights and institutional-grade
              tools.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div key={feature.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <Card className="group relative h-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className={`rounded-lg bg-card p-2 ${feature.color}`}>
                        <feature.icon className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {feature.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
