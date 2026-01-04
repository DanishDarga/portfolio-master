import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with product management, shopping cart, and secure checkout functionality.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "Task Management App",
    description: "Collaborative task manager with real-time updates, drag-and-drop, and team features.",
    technologies: ["React", "Firebase", "Tailwind CSS"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather application with location search, forecasts, and interactive maps.",
    technologies: ["JavaScript", "OpenWeather API", "CSS3"],
    github: "#",
    live: "#",
    featured: false,
  },
  {
    title: "Portfolio Generator",
    description: "Dynamic portfolio builder that generates websites from JSON configuration.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    github: "#",
    live: "#",
    featured: false,
  },
];

const ProjectsSection = () => {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              My Work
            </span>
            <h2 className="section-title mt-2">Projects</h2>
            <p className="section-subtitle mx-auto">
              A selection of projects I've built to apply my learning and explore new technologies
            </p>
          </div>

          {/* Featured Projects */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {featuredProjects.map((project, index) => (
              <div
                key={project.title}
                className="glass-card p-8 hover:border-primary/50 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Folder className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                      <Github className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    </a>
                    <a
                      href={project.live}
                      className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    </a>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary rounded-full text-xs font-mono text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Other Projects */}
          <h3 className="text-xl font-semibold text-center mb-6">Other Noteworthy Projects</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {otherProjects.map((project, index) => (
              <div
                key={project.title}
                className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold">{project.title}</h4>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      className="p-1.5 rounded hover:bg-secondary transition-colors"
                    >
                      <Github className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                    </a>
                    <a
                      href={project.live}
                      className="p-1.5 rounded hover:bg-secondary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                    </a>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* View More */}
          <div className="text-center mt-12">
            <Button variant="outline" className="border-border hover:bg-secondary">
              <Github className="w-4 h-4 mr-2" />
              View More on GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
