"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, TrendingUp, Zap, Shield, BarChart3 } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-blue-950/20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="animate-fade-in">
            <Badge variant="outline" className="mb-8 px-4 py-2 text-sm">
              <Zap className="mr-2 h-4 w-4" />
              New: Real-time AI Predictions with 95% Accuracy
            </Badge>
          </div>

          {/* Main Heading */}
          <div className="animate-fade-in-up">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              AI-Powered <span className="gradient-text">Stock Predictions</span> for Smart Investors
            </h1>
          </div>

          {/* Subtitle */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <p className="mb-10 text-xl text-muted-foreground sm:text-2xl">
              Harness the power of LSTM, GRU, and Transformer neural networks to predict stock movements with
              institutional-grade accuracy. Make informed investment decisions with confidence.
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className="animate-fade-in-up mb-16 flex flex-col gap-4 sm:flex-row sm:justify-center"
            style={{ animationDelay: "0.3s" }}
          >
            <Link href="/register">
              <Button size="lg" className="group px-8 py-4 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="px-8 py-4 text-lg bg-transparent">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          {/* Feature Pills */}
          <div
            className="animate-fade-in-up mb-16 flex flex-wrap justify-center gap-4"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center rounded-full bg-card px-4 py-2 text-sm">
              <TrendingUp className="mr-2 h-4 w-4 text-green-500" />
              95% Accuracy Rate
            </div>
            <div className="flex items-center rounded-full bg-card px-4 py-2 text-sm">
              <Shield className="mr-2 h-4 w-4 text-blue-500" />
              Enterprise Security
            </div>
            <div className="flex items-center rounded-full bg-card px-4 py-2 text-sm">
              <BarChart3 className="mr-2 h-4 w-4 text-purple-500" />
              Real-time Analysis
            </div>
          </div>

          {/* Hero Image/Demo */}
          <div className="animate-fade-in-up relative mx-auto max-w-5xl" style={{ animationDelay: "0.5s" }}>
            <div className="glass-card glow-effect p-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {/* Mock Dashboard Preview */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">AAPL Prediction</h3>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      +2.3%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current</span>
                      <span className="font-mono">$185.50</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Predicted</span>
                      <span className="font-mono text-green-400">$189.77</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="font-mono">94.2%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">TSLA Prediction</h3>
                    <Badge variant="secondary" className="bg-red-500/20 text-red-400">
                      -1.8%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current</span>
                      <span className="font-mono">$248.90</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Predicted</span>
                      <span className="font-mono text-red-400">$244.42</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="font-mono">91.7%</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">NVDA Prediction</h3>
                    <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                      +4.1%
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current</span>
                      <span className="font-mono">$875.20</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Predicted</span>
                      <span className="font-mono text-green-400">$911.08</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="font-mono">96.8%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
