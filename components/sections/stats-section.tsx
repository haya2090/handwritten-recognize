"use client"

import { motion } from "framer-motion"

const stats = [
  {
    value: "95%",
    label: "Prediction Accuracy",
    description: "Average accuracy across all models",
  },
  {
    value: "50K+",
    label: "Predictions Made",
    description: "Successful predictions delivered",
  },
  {
    value: "1000+",
    label: "Active Users",
    description: "Traders using our platform",
  },
  {
    value: "24/7",
    label: "Market Monitoring",
    description: "Continuous analysis and alerts",
  },
  {
    value: "$2.5B+",
    label: "Assets Analyzed",
    description: "Total portfolio value tracked",
  },
  {
    value: "0.3s",
    label: "Response Time",
    description: "Average prediction latency",
  },
]

export function StatsSection() {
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
            Trusted by <span className="gradient-text">Thousands</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-6 text-lg leading-8 text-muted-foreground"
          >
            Join our growing community of successful traders and investors who rely on our AI-powered predictions.
          </motion.p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-8 text-center"
              >
                <div className="text-4xl font-bold gradient-text sm:text-5xl">{stat.value}</div>
                <div className="mt-2 text-lg font-semibold">{stat.label}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
