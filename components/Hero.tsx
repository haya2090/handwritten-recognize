export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-4xl mx-auto fade-in-up">
        <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6">Welcome to EduTechAI</h1>
        <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
          Learn faster, smarter, and more effectively with our AI-driven educational platform. Transform your learning
          journey with personalized AI tutors and cutting-edge technology.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
          <button className="modern-button">Start Learning Now</button>
          <button className="modern-button-secondary">Watch Demo</button>
        </div>

        {/* Hero Animation */}
        <div className="relative">
          <div className="floating-card">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-md mx-auto">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">AI</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold">AI Tutor Active</h3>
                  <p className="text-white/60 text-sm">Ready to help you learn</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="bg-blue-500/20 rounded-lg p-3">
                  <p className="text-white text-sm">"How can I help you today?"</p>
                </div>
                <div className="bg-white/10 rounded-lg p-3">
                  <p className="text-white/80 text-sm">Explain quantum physics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
