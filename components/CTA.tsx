export default function CTA() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-6">
            Start Your AI-Powered Learning Journey Today
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join thousands of learners who are already transforming their careers with our AI-driven educational
            platform.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <button className="modern-button">Get Started Free</button>
            <button className="modern-button-secondary">Schedule Demo</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
            <div>
              <div className="text-2xl mb-2">🚀</div>
              <h3 className="text-white font-semibold mb-1">Quick Start</h3>
              <p className="text-white/60 text-sm">Begin learning in under 5 minutes</p>
            </div>
            <div>
              <div className="text-2xl mb-2">💰</div>
              <h3 className="text-white font-semibold mb-1">Free Trial</h3>
              <p className="text-white/60 text-sm">7-day free trial, no credit card required</p>
            </div>
            <div>
              <div className="text-2xl mb-2">🎓</div>
              <h3 className="text-white font-semibold mb-1">Certification</h3>
              <p className="text-white/60 text-sm">Earn industry-recognized certificates</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
