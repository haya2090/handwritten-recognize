export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      company: "Google",
      image: "/placeholder.svg?height=80&width=80",
      content:
        "EduTechAI transformed my career! The AI tutors helped me master machine learning in just 3 months. Now I'm working at my dream company!",
    },
    {
      name: "Michael Chen",
      role: "Data Scientist",
      company: "Microsoft",
      image: "/placeholder.svg?height=80&width=80",
      content:
        "The personalized learning experience is incredible. The AI adapts to my pace and learning style perfectly. Highly recommend!",
    },
    {
      name: "Emily Rodriguez",
      role: "Full Stack Developer",
      company: "Netflix",
      image: "/placeholder.svg?height=80&width=80",
      content:
        "Best investment I've made in my education. The interactive courses and 24/7 AI support made learning enjoyable and effective.",
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">Success Stories</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Hear from our students who have transformed their careers with EduTechAI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-white/60 text-sm">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
              <p className="text-white/80 italic">"{testimonial.content}"</p>
              <div className="flex text-yellow-400 mt-4">{"★".repeat(5)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
