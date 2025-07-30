"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export function CTASection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="glass-card glow-effect mx-auto max-w-4xl p-12 text-center"
        >
          <div className="mb-6">
            <Sparkles className="mx-auto h-12 w-12 text-primary" />
          </div>

          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Transform Your <span className="gradient-text">Trading Strategy?</span>
          </h2>

          <p className="mb-8 text-xl text-muted-foreground">
            Join thousands of successful traders who are already using AI to make smarter investment decisions. Start
            your free trial today and experience the power of institutional-grade predictions.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/register">
              <Button size="lg" className="group px-8 py-4 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg bg-transparent">
                Schedule Demo
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">7 Days</div>
              <div className="text-sm text-muted-foreground">Free Trial</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">No Setup</div>
              <div className="text-sm text-muted-foreground">Instant Access</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
