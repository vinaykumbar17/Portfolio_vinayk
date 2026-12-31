
import {
  Code,
  Database,
  Brain,
  Wrench,
  Monitor,
  Server,
  Sparkles,
  Zap,
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: "Programming Languages",
      skills: [
        "Java",
        "JavaScript",
        "TypeScript",
        "Python",
        "SQL",
      ],
      gradient: "from-primary to-secondary",
      level: "Programming",
    },
    {
      icon: Monitor,
      title: "Frontend Development",
      skills: [
        "React.js",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Vite",
        "Responsive Design",
      ],
      gradient: "from-secondary to-accent",
      level: "Frontend",
    },
    {
      icon: Server,
      title: "Backend Development",
      skills: [
        "Node.js",
        "Express.js",
        "Spring Boot",
        "FastAPI",
        "REST APIs",
        "WebSockets",
      ],
      gradient: "from-accent to-primary",
      level: "Backend",
    },
    {
      icon: Database,
      title: "Databases & Cloud",
      skills: [
        "MySQL",
        "MongoDB",
        "Firebase",
        "Cloud Firestore",
        "Firebase Auth",
      ],
      gradient: "from-primary via-secondary to-accent",
      level: "Database",
    },
    {
      icon: Brain,
      title: "AI & ML Technologies",
      skills: [
        "Machine Learning",
        "NLP",
        "Gemini API",
        "Gemini Live API",
        "Faster Whisper",
        "AI Integration",
      ],
      gradient: "from-secondary to-primary",
      level: "Artificial Intelligence",
    },
    {
      icon: Wrench,
      title: "Developer Tools & Concepts",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Capacitor",
        "SDLC",
        "Debugging",
        "Data Structures",
      ],
      gradient: "from-accent via-primary to-secondary",
      level: "Development Tools",
    },
  ];

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-20 px-4 bg-muted/30 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-6 w-64 sm:w-96 h-64 sm:h-96 bg-primary/5 rounded-full blur-3xl"></div>

        <div className="absolute bottom-1/4 right-6 w-64 sm:w-96 h-64 sm:h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-xs sm:text-sm font-medium mb-4 backdrop-blur-sm">
            <Zap className="w-4 h-4" />
            <span>Technical Abilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Technical{" "}
            <span className="gradient-primary bg-clip-text">
              Expertise
            </span>
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mt-4"></div>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed">
            A diverse technical skill set spanning full stack
            development, backend engineering, database management,
            AI integration, and modern software development practices.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group relative bg-card/50 backdrop-blur-sm rounded-3xl p-5 sm:p-6 shadow-soft border border-border/50 hover:shadow-glow hover:-translate-y-2 transition-smooth animate-slide-up overflow-hidden"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Hover Glow Layer */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-smooth`}
              ></div>

              <div className="relative z-10 flex gap-4">

                {/* Icon Block - Left Side */}
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${category.gradient} rounded-2xl flex-shrink-0 flex items-center justify-center shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-smooth`}
                >
                  <category.icon
                    className="text-white"
                    size={26}
                  />
                </div>

                {/* Text Block - Right Side */}
                <div className="flex-1 min-w-0">

                  {/* Category Badge */}
                  <span
                    className={`px-3 py-1 bg-gradient-to-r ${category.gradient} text-white/80 rounded-full text-xs font-semibold inline-block mb-2 backdrop-blur-sm`}
                  >
                    {category.level}
                  </span>

                  {/* Category Title */}
                  <h3 className="text-lg sm:text-xl font-bold mb-3 group-hover:text-primary transition-smooth">
                    {category.title}
                  </h3>

                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skill}
                        className="px-3 py-2 bg-muted/50 backdrop-blur-sm rounded-lg text-sm font-medium border border-border/50 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white hover:border-transparent hover:scale-105 hover:shadow-soft transition-smooth cursor-default"
                        style={{
                          animationDelay: `${
                            index * 0.1 + skillIndex * 0.05
                          }s`,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative Glow */}
              <div
                className={`absolute -bottom-3 -right-3 w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br ${category.gradient} rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition`}
              ></div>

              {/* Hover Sparkle */}
              <Sparkles
                className="absolute top-4 right-4 text-primary opacity-0 group-hover:opacity-100 transition-smooth animate-pulse"
                size={16}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
