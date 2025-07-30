export default function Courses() {
  const courses = [
    {
      title: "AI & Machine Learning",
      description:
        "Master artificial intelligence and machine learning with hands-on projects and real-world applications.",
      level: "Intermediate",
      duration: "12 weeks",
      students: "2.5k",
      rating: "4.9",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Web Development",
      description: "Build modern web applications using React, Next.js, and the latest web technologies.",
      level: "Beginner",
      duration: "16 weeks",
      students: "5.2k",
      rating: "4.8",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Data Science",
      description: "Analyze data, create visualizations, and build predictive models using Python and advanced tools.",
      level: "Intermediate",
      duration: "14 weeks",
      students: "3.1k",
      rating: "4.9",
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Cybersecurity",
      description: "Learn to protect systems and networks from digital attacks with comprehensive security training.",
      level: "Advanced",
      duration: "10 weeks",
      students: "1.8k",
      rating: "4.7",
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <section id="courses" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold gradient-text mb-4">Popular Courses</h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explore our most popular AI-enhanced courses designed to accelerate your learning and career growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {courses.map((course, index) => (
            <div key={index} className="course-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="course-image">
                <img
                  src={course.image || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
                <div className="course-level">{course.level}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                <p className="text-white/70 text-sm mb-4 line-clamp-3">{course.description}</p>

                <div className="flex items-center justify-between text-sm text-white/60 mb-4">
                  <span>⏱️ {course.duration}</span>
                  <span>👥 {course.students}</span>
                  <span>⭐ {course.rating}</span>
                </div>

                <button className="w-full modern-button-small">Enroll Now</button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="modern-button-secondary">View All Courses</button>
        </div>
      </div>
    </section>
  )
}
