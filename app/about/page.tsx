import Link from "next/link"
import Header from "@/components/Header"

export default function AboutPage() {
  const features = [
    {
      icon: "🤖",
      title: "Advanced AI Models",
      description: "LSTM, GRU, and Transformer neural networks trained on years of market data",
    },
    {
      icon: "📊",
      title: "Real-time Analysis",
      description: "Process market data in real-time with sub-second prediction updates",
    },
    {
      icon: "🎯",
      title: "High Accuracy",
      description: "Achieve 85-95% prediction accuracy across different market conditions",
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      description: "Enterprise-grade security with encrypted data and private predictions",
    },
  ]

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief AI Officer",
      background: "Former Google AI researcher with 10+ years in machine learning",
    },
    {
      name: "Michael Rodriguez",
      role: "Head of Engineering",
      background: "Ex-Tesla software architect specializing in high-performance systems",
    },
    {
      name: "Emily Watson",
      role: "Financial Markets Expert",
      background: "20 years Wall Street experience at Goldman Sachs and JP Morgan",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <Header />

      <div className="container mx-auto px-6 py-12 pt-32">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6">About StockPredict AI</h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We're revolutionizing financial markets with cutting-edge artificial intelligence, making sophisticated
            stock prediction accessible to everyone from individual investors to institutional traders.
          </p>
        </div>

        {/* Mission Section */}
        <div className="card mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold gradient-text mb-6">Our Mission</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                To democratize financial intelligence by providing AI-powered stock predictions that help investors make
                informed decisions and achieve their financial goals.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                We believe that advanced AI shouldn't be limited to Wall Street giants. Our platform brings
                institutional-grade prediction models to everyone.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-300">
                A world where every investor has access to AI-powered insights for smarter financial decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center gradient-text mb-12">What Makes Us Different</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover:scale-105 transition-transform">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-300 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <div className="card mb-16">
          <h2 className="text-3xl font-bold gradient-text mb-8 text-center">Our Technology</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🧠</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Neural Networks</h3>
              <p className="text-gray-300 text-sm">
                LSTM and GRU networks specifically designed for time-series financial data analysis
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Processing</h3>
              <p className="text-gray-300 text-sm">
                High-performance computing infrastructure for instant market analysis and predictions
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Market Data</h3>
              <p className="text-gray-300 text-sm">
                Integration with multiple data sources for comprehensive market coverage and analysis
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center gradient-text mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-blue-400 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-300 text-sm">{member.background}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="card mb-16">
          <h2 className="text-3xl font-bold text-center gradient-text mb-12">By the Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">95%</div>
              <p className="text-gray-300">Peak Accuracy</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">50K+</div>
              <p className="text-gray-300">Predictions Made</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">1000+</div>
              <p className="text-gray-300">Active Users</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">24/7</div>
              <p className="text-gray-300">Market Monitoring</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold gradient-text mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of investors who are already using AI to make smarter trading decisions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/signup" className="btn-primary">
              Start Free Trial
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
