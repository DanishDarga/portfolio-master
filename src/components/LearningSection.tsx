import { BookOpen, Code, Lightbulb, Target } from "lucide-react";

const learnings = [
  {
    icon: Code,
    title: "Web Technologies",
    description: "Deep dive into modern web development including HTML5, CSS3, JavaScript, and responsive design principles.",
    topics: ["Semantic HTML", "CSS Grid & Flexbox", "ES6+ JavaScript", "DOM Manipulation"],
  },
  {
    icon: Lightbulb,
    title: "Software Engineering",
    description: "Understanding software development lifecycle, design patterns, and best practices for building scalable applications.",
    topics: ["SDLC Models", "Design Patterns", "Clean Code", "Version Control"],
  },
  {
    icon: Target,
    title: "Frontend Frameworks",
    description: "Building dynamic user interfaces with React, state management, and component-based architecture.",
    topics: ["React Components", "Hooks & State", "Props & Context", "React Router"],
  },
  {
    icon: BookOpen,
    title: "Backend Development",
    description: "Server-side programming with Node.js and Express, API development, and database management.",
    topics: ["RESTful APIs", "Express.js", "Authentication", "Database Design"],
  },
];

const LearningSection = () => {
  return (
    <section id="learning" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              Academic Journey
            </span>
            <h2 className="section-title mt-2">Learning</h2>
            <p className="section-subtitle mx-auto">
              Key topics and concepts I'm mastering through my courses
            </p>
          </div>

          {/* Learning Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {learnings.map((item, index) => (
              <div
                key={item.title}
                className="glass-card p-8 hover:border-primary/50 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-3 py-1 bg-secondary rounded-full text-xs font-mono text-muted-foreground"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
