import { Code2, Database, Globe, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Globe,
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    icon: Database,
    title: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    icon: Code2,
    title: "Database",
    items: ["MongoDB", "MySQL"],
  },
  {
    icon: Sparkles,
    title: "Tools",
    items: ["Git", "VS Code", "Figma"],
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              Get to know me
            </span>
            <h2 className="section-title mt-2">About Me</h2>
            <p className="section-subtitle mx-auto">
              A passionate developer with a love for creating impactful digital experiences
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Bio */}
            <div className="space-y-6">
              <div className="glass-card p-8">
                <h3 className="text-xl font-semibold mb-4">Academic Background</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I'm a Computer Science student in my 6th semester, specializing in 
                  Web Technologies and Software Engineering. My journey began with 
                  curiosity about how websites work, and it has evolved into a 
                  deep passion for building full-stack applications.
                </p>
              </div>

              <div className="glass-card p-8">
                <h3 className="text-xl font-semibold mb-4">What Drives Me</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I believe in writing clean, maintainable code and creating user 
                  experiences that are both beautiful and functional. My goal is 
                  to bridge the gap between design and technology, crafting 
                  solutions that make a real difference.
                </p>
              </div>
            </div>

            {/* Right - Skills Overview */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="glass-card p-6 hover:border-primary/50 transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <ul className="space-y-1">
                    {item.items.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm text-muted-foreground font-mono"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
