"use client"
import { useState } from "react"
import Link from "next/link"

export default function ModelsPage() {
  const [selectedModel, setSelectedModel] = useState("lstm")

  const models = [
    {
      id: "lstm",
      name: "LSTM Neural Network",
      description: "Long Short-Term Memory networks for capturing temporal dependencies in stock price movements.",
      accuracy: "89.3%",
      features: ["Time-series analysis", "Memory cells", "Gradient flow control", "Sequential learning"],
      pros: ["Excellent for long sequences", "Handles vanishing gradients", "Good for trend analysis"],
      cons: ["Computationally intensive", "Requires large datasets", "Complex architecture"],
      useCase: "Best for long-term trend prediction and complex pattern recognition",
    },
    {
      id: "gru",
      name: "GRU Neural Network",
      description: "Gated Recurrent Unit - a simplified version of LSTM with fewer parameters.",
      accuracy: "87.1%",
      features: ["Simplified gating", "Faster training", "Fewer parameters", "Good generalization"],
      pros: ["Faster than LSTM", "Less overfitting", "Simpler architecture"],
      cons: ["Less memory capacity", "May miss complex patterns", "Limited for very long sequences"],
      useCase: "Ideal for medium-term predictions with limited computational resources",
    },
    {
      id: "transformer",
      name: "Transformer Model",
      description: "Attention-based model that can capture long-range dependencies without recurrence.",
      accuracy: "91.7%",
      features: ["Self-attention mechanism", "Parallel processing", "Position encoding", "Multi-head attention"],
      pros: ["State-of-the-art accuracy", "Parallel training", "Captures global patterns"],
      cons: ["Requires more data", "Complex to tune", "High memory usage"],
      useCase: "Best for high-frequency trading and complex market analysis",
    },
    {
      id: "hybrid",
      name: "Hybrid LSTM-GRU",
      description: "Combines the strengths of both LSTM and GRU architectures for optimal performance.",
      accuracy: "90.5%",
      features: ["Combined architecture", "Balanced performance", "Adaptive learning", "Robust predictions"],
      pros: ["Best of both worlds", "Stable performance", "Good for various timeframes"],
      cons: ["More complex", "Longer training time", "Requires tuning"],
      useCase: "Versatile model suitable for most stock prediction scenarios",
    },
  ]

  const currentModel = models.find((m) => m.id === selectedModel) || models[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pt-20">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">AI Models</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our advanced machine learning models for stock price prediction
          </p>
        </div>

        {/* Model Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {models.map((model) => (
            <button
              key={model.id}
              onClick={() => setSelectedModel(model.id)}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                selectedModel === model.id
                  ? "bg-blue-500/20 border-blue-500 text-blue-300"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <h3 className="font-bold mb-2">{model.name}</h3>
              <p className="text-sm opacity-80">Accuracy: {model.accuracy}</p>
            </button>
          ))}
        </div>

        {/* Model Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Model Info */}
          <div className="card">
            <h2 className="text-2xl font-bold gradient-text mb-4">{currentModel.name}</h2>
            <p className="text-gray-300 mb-6">{currentModel.description}</p>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Key Features</h3>
              <ul className="space-y-2">
                {currentModel.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <span className="text-green-400 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-green-400 mb-2">Advantages</h4>
                <ul className="space-y-1 text-sm">
                  {currentModel.pros.map((pro, index) => (
                    <li key={index} className="text-gray-300">
                      • {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-400 mb-2">Limitations</h4>
                <ul className="space-y-1 text-sm">
                  {currentModel.cons.map((con, index) => (
                    <li key={index} className="text-gray-300">
                      • {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="card">
            <h3 className="text-xl font-bold mb-4">Performance Metrics</h3>
            <div className="space-y-4">
              <div className="metric-card">
                <div className="text-2xl font-bold text-green-400">{currentModel.accuracy}</div>
                <div className="text-sm text-gray-400">Prediction Accuracy</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="metric-card">
                  <div className="text-xl font-bold text-blue-400">2.45</div>
                  <div className="text-xs text-gray-400">RMSE</div>
                </div>
                <div className="metric-card">
                  <div className="text-xl font-bold text-purple-400">1.23</div>
                  <div className="text-xs text-gray-400">MAE</div>
                </div>
                <div className="metric-card">
                  <div className="text-xl font-bold text-orange-400">0.89</div>
                  <div className="text-xs text-gray-400">R² Score</div>
                </div>
                <div className="metric-card">
                  <div className="text-xl font-bold text-yellow-400">12.3%</div>
                  <div className="text-xs text-gray-400">MAPE</div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <h4 className="font-semibold text-blue-300 mb-2">Best Use Case</h4>
              <p className="text-sm text-blue-200">{currentModel.useCase}</p>
            </div>
          </div>
        </div>

        {/* Architecture Diagram */}
        <div className="card mb-12">
          <h3 className="text-xl font-bold mb-4">Model Architecture</h3>
          <div className="bg-slate-800/50 rounded-lg p-6 text-center">
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="bg-blue-500/20 px-4 py-2 rounded">Input Layer</div>
              <span>→</span>
              <div className="bg-purple-500/20 px-4 py-2 rounded">{currentModel.name}</div>
              <span>→</span>
              <div className="bg-green-500/20 px-4 py-2 rounded">Dense Layer</div>
              <span>→</span>
              <div className="bg-orange-500/20 px-4 py-2 rounded">Output</div>
            </div>
            <p className="text-gray-400 mt-4 text-sm">
              Simplified architecture diagram - actual implementation includes multiple layers and regularization
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to try {currentModel.name}?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/predictions" className="btn-primary">
              Start Predicting
            </Link>
            <Link href="/contact" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
