import Link from "next/link"

export default function PredictionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white pt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">Stock Predictions</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Generate AI-powered stock price predictions with confidence intervals
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Prediction Form</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Stock Symbol</label>
                <select className="input-field">
                  <option value="AAPL">AAPL - Apple Inc.</option>
                  <option value="GOOGL">GOOGL - Alphabet Inc.</option>
                  <option value="MSFT">MSFT - Microsoft Corp.</option>
                  <option value="TSLA">TSLA - Tesla Inc.</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Prediction Period (Days)</label>
                <input type="number" min="1" max="90" defaultValue="30" className="input-field" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Model Type</label>
                <select className="input-field">
                  <option value="lstm">LSTM Neural Network</option>
                  <option value="gru">GRU Neural Network</option>
                  <option value="transformer">Transformer Model</option>
                </select>
              </div>

              <button type="submit" className="w-full btn-primary">
                Generate Prediction
              </button>
            </form>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link href="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
