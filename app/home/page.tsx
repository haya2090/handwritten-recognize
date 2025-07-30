export default function HomePage() {
  return (
    <main className="px-6 py-12 space-y-16">
      {/* Hero Section */}
      <section className="text-center fade-in-up">
        <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">Welcome to EduTechAI</h1>
        <p className="max-w-2xl mx-auto text-lg text-white/80 mb-8">
          Learn faster, smarter, and more effectively with our AI-driven educational platform.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#features" className="modern-button">
            Get Started
          </a>
          <a href="#features" className="modern-button-secondary">
            Learn More
          </a>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto fade-in-up">
        <div className="stats-card">
          <div className="stats-number">98%</div>
          <div className="stats-label">Success Rate</div>
        </div>
        <div className="stats-card">
          <div className="stats-number">25k+</div>
          <div className="stats-label">Students</div>
        </div>
        <div className="stats-card">
          <div className="stats-number">120+</div>
          <div className="stats-label">Courses</div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto fade-in-up">
        <div className="feature-card">
          <div className="feature-icon glow-pulse">🤖</div>
          <h3 className="feature-title">AI Tutors</h3>
          <p className="feature-description">
            Get help from intelligent virtual tutors 24/7 tailored to your learning pace.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon glow-pulse">📊</div>
          <h3 className="feature-title">Smart Analytics</h3>
          <p className="feature-description">
            Track your progress with data-driven insights and personalized feedback.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon glow-pulse">🌐</div>
          <h3 className="feature-title">Global Access</h3>
          <p className="feature-description">
            Study anytime, anywhere with multilingual support and offline materials.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center fade-in-up">
        <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">Start Your Learning Journey</h2>
        <p className="max-w-xl mx-auto text-white/80 mb-8">
          Join thousands of learners leveraging AI to boost their skills and career potential.
        </p>
        <a href="#" className="modern-button">
          Join Now
        </a>
      </section>
    </main>
  )
}
