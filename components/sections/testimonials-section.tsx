"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Portfolio Manager",
    company: "Goldman Sachs",
    image: "/placeholder.svg?height=40&width=40",
    content:
      "StockPredict AI has revolutionized our trading strategy. The LSTM models consistently deliver 90%+ accuracy, helping us outperform the market by 15% this quarter.",
    rating: 5,
    badge: "Institutional",
  },
  {
    name: "Michael Rodriguez",
    role: "Day Trader",
    company: "Independent",
    image: "/placeholder.svg?height=40&width=40",
    content:
      "The real-time predictions are incredible. I've increased my success rate from 60% to 87% since using their Transformer models. The confidence intervals help me manage risk perfectly.",
    rating: 5,
    badge: "Individual",
  },
  {
    name: "Emily Watson",
    role: "Financial Advisor",
    company: "Morgan Stanley",
    image: "/placeholder.svg?height=40&width=40",
    content:
      "My clients love the transparency and accuracy. The AI explanations help them understand market movements, and our portfolio performance has improved significantly.",
    rating: 5,
    badge: "Advisory",
  },
  {
    name: "David Kim",
    role: "Hedge Fund Manager",
    company: "Quantum Capital",
    image: "/placeholder.svg?height=40&width=40",
    content:
      "We've integrated their API into our trading systems. The sub-second latency and 95% accuracy on high-frequency predictions have given us a significant competitive edge.",
    rating: 5,
    badge: "Enterprise",
  },
  {
    name: "Lisa Thompson",
    role: "Retail Investor",
    company: "Personal Trading",
    image: "/placeholder.svg?height=40&width=40",
    content:
      "As a beginner, the educational features and clear predictions helped me learn while earning. I've grown my portfolio by 23% in just 6 months with their guidance.",
    rating: 5,
    badge: "Beginner",
  },
  {
    name: "James Wilson",
    role: "Quantitative Analyst",
    company: "JP Morgan",
    image: "/placeholder.svg?height=40&width=40",
    content:
      "The custom model training feature is outstanding. We've built specialized models for our sector focus, achieving even higher accuracy rates for our specific use cases.",
    rating: 5,
    badge: "Quant",
  },
]

export function TestimonialsSection() {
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
            What Our <span className="gradient-text">Users Say</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-muted-foreground"
          >
            From individual traders to institutional investors, see how StockPredict AI is transforming investment
            strategies worldwide.
          </motion.p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                  <CardContent className="p-6">
                    {/* Rating */}
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {testimonial.badge}
                      </Badge>
                    </div>

                    {/* Content */}
                    <blockquote className="mb-6 text-sm leading-relaxed text-muted-foreground">
                      "{testimonial.content}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                        <AvatarFallback>
                          {testimonial.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="ml-3">
                        <div className="font-semibold text-sm">{testimonial.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {testimonial.role} • {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
