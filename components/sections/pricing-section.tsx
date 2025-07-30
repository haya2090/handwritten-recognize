"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap, Crown } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const plans = [
  {
    name: "Starter",
    description: "Perfect for individual traders getting started",
    price: 29,
    period: "month",
    icon: Star,
    badge: "Most Popular",
    features: [
      "Up to 100 predictions per month",
      "LSTM & GRU models",
      "Basic portfolio tracking",
      "Email support",
      "Mobile app access",
      "Historical data (1 year)",
    ],
    limitations: ["No custom models", "Standard support only"],
  },
  {
    name: "Professional",
    description: "Advanced features for serious traders",
    price: 99,
    period: "month",
    icon: Zap,
    badge: "Best Value",
    popular: true,
    features: [
      "Unlimited predictions",
      "All AI models (LSTM, GRU, Transformer)",
      "Advanced portfolio analytics",
      "Real-time alerts",
      "Priority support",
      "Historical data (5 years)",
      "Custom indicators",
      "API access (1000 calls/day)",
    ],
    limitations: [],
  },
  {
    name: "Enterprise",
    description: "Full-scale solution for institutions",
    price: 499,
    period: "month",
    icon: Crown,
    badge: "Enterprise",
    features: [
      "Unlimited everything",
      "Custom model training",
      "White-label solution",
      "Dedicated account manager",
      "24/7 phone support",
      "Historical data (10+ years)",
      "Advanced API (unlimited)",
      "Custom integrations",
      "SLA guarantee",
      "On-premise deployment",
    ],
    limitations: [],
  },
]

export function PricingSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-muted-foreground"
          >
            Choose the perfect plan for your trading needs. All plans include our core AI prediction engine with no
            hidden fees.
          </motion.p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`relative h-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 ${
                    plan.popular ? "border-primary shadow-lg shadow-primary/20" : ""
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge
                        className={`px-3 py-1 ${
                          plan.popular ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {plan.badge}
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-8">
                    <div
                      className={`mx-auto rounded-lg p-3 w-fit ${
                        plan.popular ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      <plan.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">${plan.price}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <Check className="mr-3 h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link href="/register" className="block">
                      <Button
                        className={`w-full ${plan.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                        variant={plan.popular ? "default" : "outline"}
                      >
                        Get Started
                      </Button>
                    </Link>

                    <div className="text-center text-xs text-muted-foreground">No setup fees • Cancel anytime</div>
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
          <p className="text-muted-foreground mb-4">
            Need a custom solution? We offer tailored packages for large institutions.
          </p>
          <Link href="/contact">
            <Button variant="outline">Contact Sales</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
