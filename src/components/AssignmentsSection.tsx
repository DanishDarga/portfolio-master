import { CheckCircle, Clock, FileCode } from "lucide-react";

const assignments = [
  {
    title: "Responsive Portfolio Website",
    course: "Web Technologies",
    status: "completed",
    description: "Built a fully responsive portfolio using HTML, CSS Grid, and Flexbox.",
    technologies: ["HTML5", "CSS3", "Responsive Design"],
  },
  {
    title: "JavaScript Todo Application",
    course: "Web Technologies",
    status: "completed",
    description: "Interactive task manager with local storage, CRUD operations, and filters.",
    technologies: ["JavaScript", "DOM API", "LocalStorage"],
  },
  {
    title: "React E-commerce Frontend",
    course: "Software Engineering",
    status: "in-progress",
    description: "Building a product catalog with cart functionality using React and Context API.",
    technologies: ["React", "Context API", "Tailwind CSS"],
  },
  {
    title: "REST API Development",
    course: "Software Engineering",
    status: "in-progress",
    description: "Creating a backend API with Node.js, Express, and MongoDB for user management.",
    technologies: ["Node.js", "Express", "MongoDB"],
  },
];

const AssignmentsSection = () => {
  return (
    <section id="assignments" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              Course Work
            </span>
            <h2 className="section-title mt-2">Assignments</h2>
            <p className="section-subtitle mx-auto">
              Practical projects and assignments completed during my courses
            </p>
          </div>

          {/* Assignments List */}
          <div className="space-y-4">
            {assignments.map((assignment, index) => (
              <div
                key={assignment.title}
                className="glass-card p-6 hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <FileCode className="w-6 h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold">{assignment.title}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                        {assignment.course}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {assignment.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {assignment.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-secondary rounded text-xs font-mono text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Status */}
                  <div
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shrink-0 ${
                      assignment.status === "completed"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {assignment.status === "completed" ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        Completed
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4" />
                        In Progress
                      </>
                    )}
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

export default AssignmentsSection;
