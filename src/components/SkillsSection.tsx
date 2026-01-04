import { useEffect, useRef, useState } from "react";

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  // Languages
  { name: "HTML5", level: 90, category: "Languages" },
  { name: "CSS3", level: 85, category: "Languages" },
  { name: "JavaScript", level: 80, category: "Languages" },
  { name: "TypeScript", level: 70, category: "Languages" },
  { name: "Python", level: 65, category: "Languages" },
  // Frameworks
  { name: "React", level: 75, category: "Frameworks" },
  { name: "Node.js", level: 70, category: "Frameworks" },
  { name: "Express.js", level: 65, category: "Frameworks" },
  { name: "Tailwind CSS", level: 85, category: "Frameworks" },
  // Databases
  { name: "MongoDB", level: 60, category: "Databases" },
  { name: "MySQL", level: 65, category: "Databases" },
];

const categories = ["Languages", "Frameworks", "Databases"];

const SkillBar = ({ skill, isVisible }: { skill: Skill; isVisible: boolean }) => {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-sm">{skill.name}</span>
        <span className="text-primary font-mono text-sm">{skill.level}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${skill.level}%` : "0%",
          }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Languages");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredSkills = skills.filter(
    (skill) => skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 bg-secondary/20" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              Technical Expertise
            </span>
            <h2 className="section-title mt-2">Skills</h2>
            <p className="section-subtitle mx-auto">
              A comprehensive overview of my technical abilities and proficiencies
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground glow"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="glass-card p-8">
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
              {filteredSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  className="animate-fade-in"
                >
                  <SkillBar skill={skill} isVisible={isVisible} />
                </div>
              ))}
            </div>
          </div>

          {/* Additional Skills */}
          <div className="mt-8 text-center">
            <p className="text-muted-foreground mb-4">Also familiar with:</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Git", "GitHub", "VS Code", "Figma", "REST APIs", "Responsive Design", "Agile"].map(
                (tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 bg-secondary rounded-full text-sm text-muted-foreground border border-border"
                  >
                    {tool}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
