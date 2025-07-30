"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Cpu, Zap, Brain, Layers } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const models = [
  {
    name: "LSTM Neural Network",
    description: "Long Short-Term Memory networks excel at capturing long-term dependencies in stock price movements.",
    accuracy: 89.3,
    speed: "Fast",
    complexity: "Medium",
    icon: Brain,
    features: [
      "Excellent for trend analysis",
      "Handles vanishing gradients",
      "Memory cell architecture",
      "Sequential pattern recognition",
    ],
    bestFor: "Long-term trend prediction and complex pattern recognition",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "GRU Neural Network",
    description:
      "Gated Recurrent Units provide faster training with simplified architecture while maintaining high accuracy.",
    accuracy: 87.1,
    speed: "Very Fast",
    complexity: "Low",
    icon: Zap,
    features: ["Faster than LSTM", "Simplified gating mechanism", "Good generalization", "Efficient training"],
    bestFor: "Medium-term predictions with limited computational resources",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Transformer Model",
    description:
      "State-of-the-art attention-based architecture that captures global market patterns and relationships.",
    accuracy: 91.7,
    speed: "Medium",
    complexity: "High",
    icon: Layers,
    features: ["Self-attention mechanism", "Parallel processing", "Global pattern capture", "Multi-head attention"],
    bestFor: "High-frequency trading and complex market analysis",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Hybrid LSTM-GRU",
    description: "Combines the strengths of both LSTM and GRU architectures for optimal performance across scenarios.",
    accuracy: 90.5,
    speed: "Medium",
    complexity: "Medium",
    icon: Cpu,
    features: ["Best of both worlds", "Adaptive learning", "Robust predictions", "Balanced performance"],
    bestFor: "Versatile model suitable for most stock prediction scenarios",
    color: "from-orange-500 to-red-500",
  },
]

export function ModelsSection() {
  return (
    <section className="py-24 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Advanced <span className="gradient-text">AI Models</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-muted-foreground"
          >
            Choose from our suite of cutting-edge neural network architectures, each optimized for different trading
            scenarios and market conditions.
          </motion.p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {models.map((model, index) => (
              <motion.div
                key={model.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group relative h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${model.color} opacity-5 transition-opacity group-hover:opacity-10`}
                  />

                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className={`rounded-lg bg-gradient-to-r ${model.color} p-2 text-white`}>
                        <model.icon className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary" className="font-mono">
                        {model.accuracy}% Accuracy
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{model.name}</CardTitle>
                    <CardDescription className="text-base">{model.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Performance Metrics */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Accuracy</span>
                        <span className="font-mono">{model.accuracy}%</span>
                      </div>
                      <Progress value={model.accuracy} className="h-2" />

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Speed:</span>
                          <span className="font-medium">{model.speed}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Complexity:</span>
                          <span className="font-medium">{model.complexity}</span>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="mb-3 font-semibold">Key Features</h4>
                      <ul className="space-y-2 text-sm">
                        {model.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center">
                            <div className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Best For */}
                    <div className="rounded-lg bg-muted/50 p-4">
                      <h4 className="mb-2 font-semibold text-sm">Best For</h4>
                      <p className="text-sm text-muted-foreground">{model.bestFor}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link href="/models">
            <Button size="lg" className="group">
              Explore All Models
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
