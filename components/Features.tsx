export default function Features() {
  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Tutors",
      description:
        "Get personalized help from intelligent virtual tutors available 24/7, tailored to your learning pace and style.",
    },
    {
      icon: "📊",
      title: "Smart Analytics",
      description:
        "Track your progress with detailed insights, performance metrics, and personalized recommendations for improvement.",
    },
    {
      icon: "🌐",
      title: "Global Access",
      description:
        "Study anytime, anywhere with multilingual support, offline materials, and cross-device synchronization.",
    },
    {
      icon: "🎯",
      title: "Adaptive Learning",
      description:
        "Our AI adapts to your learning style, adjusting difficulty and content to optimize your educational experience.",
    },
    {
      icon: "🏆",
      title: "Gamification",
      description:
        "Earn badges, compete with friends, and unlock achievements as you progress through your learning journey.",
    },
    {
      icon: "💬",
      title: "Interactive Community",
      description:
        "Connect with fellow learners, join study groups, and collaborate on projects in our vibrant community.",
    },
  ]

  return (
    <section id="features" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">Powerful Features</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Discover the cutting-edge features that make EduTechAI the most advanced learning platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="feature-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="feature-icon glow-pulse">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
