export default function Stats() {
  const stats = [
    { number: "98%", label: "Success Rate", description: "Students achieve their goals" },
    { number: "25k+", label: "Active Students", description: "Learning worldwide" },
    { number: "120+", label: "AI Courses", description: "Across all subjects" },
    { number: "24/7", label: "AI Support", description: "Always available" },
  ]

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">Trusted by Thousands</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Join our growing community of learners who are achieving amazing results with AI-powered education.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="stats-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="stats-number">{stat.number}</div>
              <div className="stats-label">{stat.label}</div>
              <p className="text-white/60 text-sm mt-2">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
