
import {
  GraduationCap,
  Award,
  Calendar,
  TrendingUp,
} from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "B.E. in Computer Science & Engineering (AI & ML)",
      institution:
        "KLS Vishwanathrao Deshpande Institute of Technology, Haliyal",
      period: "Dec 2023 - Jul 2026",
      score: "CGPA: 7.88",
      color: "primary",
      link: "https://klsvdit.edu.in/",
    },
    {
      degree: "Diploma in Computer Science & Engineering",
      institution:
        "K.H. Kabbur Institute of Engineering, Dharwad",
      period: "Nov 2020 - Jul 2023",
      score: "CGPA: 7.42",
      color: "secondary",
      link: "https://www.khkie.co.in/",
    },
    {
      degree: "Secondary Education (SSLC)",
      institution:
        "St. Theresa English Medium School, Alnavar",
      period: "Jun 2016 - Apr 2020",
      score: "83.84%",
      color: "accent",
    },
  ];

  const colorMap: Record<string, string> = {
    primary:
      "from-primary to-primary bg-primary text-primary bg-primary/10",
    secondary:
      "from-secondary to-secondary bg-secondary text-secondary bg-secondary/10",
    accent:
      "from-accent to-accent bg-accent text-accent bg-accent/10",
  };

  return (
    <section
      id="education"
      className="relative py-16 sm:py-20 px-4 bg-muted/30 overflow-hidden"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-16 left-5 w-40 sm:w-64 md:w-72 h-40 sm:h-64 md:h-72 bg-primary/5 rounded-full blur-3xl"></div>

        <div className="absolute bottom-16 right-5 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-9 sm:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-xs sm:text-sm font-medium mb-4">
            <GraduationCap className="w-4 h-4" />
            <span>Educational Background</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Academic{" "}
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative">

          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent rounded-full shadow-glow"></div>

          {education.map((edu, index) => (
            <div
              key={index}
              className="relative mb-10 lg:mb-16 last:mb-0 animate-slide-up"
              style={{
                animationDelay: `${index * 0.2}s`,
              }}
            >
              <a
                href={edu.link}
                target={edu.link ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`
                  block group bg-card lg:bg-card/50 backdrop-blur-sm rounded-3xl
                  p-5 sm:p-8 shadow-soft transition-smooth
                  border border-border/50
                  hover:shadow-glow hover:-translate-y-1

                  relative max-w-full
                  ${index % 2 === 0 ? "text-right" : ""}

                  ${edu.link ? "cursor-pointer" : "cursor-default"}
                `}
              >
                {/* Timeline Dot */}
                <div
                  className={`
                    absolute left-1/2 -top-2 lg:top-10
                    w-4 h-4 lg:w-6 lg:h-6 rounded-full
                    bg-gradient-to-br ${colorMap[edu.color]}
                    transform -translate-x-1/2
                    ring-4 ring-background shadow-glow
                    group-hover:scale-125 transition-smooth
                  `}
                >
                  <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
                </div>

                {/* Content */}
                <div
                  className={`
                    flex flex-col sm:flex-row items-start gap-6
                    ${index % 2 === 0 ? "sm:flex-row-reverse" : ""}
                  `}
                >
                  {/* Icon */}
                  <div
                    className={`
                      absolute top-4 sm:relative sm:top-auto sm:inset-x-auto w-10 h-10 sm:w-16 sm:h-16
                      ${index % 2 === 0 ? "left-5" : "right-5"}
                      flex-shrink-0 rounded-2xl
                      flex items-center justify-center
                      shadow-soft group-hover:scale-110
                      group-hover:rotate-3 transition-smooth
                      bg-gradient-to-br ${colorMap[edu.color]}
                    `}
                  >
                    <GraduationCap
                      className="text-white w-5 h-5 sm:w-7 sm:h-7"
                      size={28}
                    />

                    <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-smooth"></div>
                  </div>

                  {/* Text */}
                  <div className="w-full sm:flex-1 min-w-0 space-y-2 sm:space-y-3">

                    {/* Completion Status */}
                    <div
                      className={`inline-block mb-3 sm:mb-0 px-3 py-1 rounded-full text-xs font-semibold bg-${edu.color}/10 text-${edu.color}`}
                    >
                      Completed
                    </div>

                    {/* Degree */}
                    <h3 className="text-base sm:text-xl font-bold group-hover:text-primary transition-smooth">
                      {edu.degree}
                    </h3>

                    {/* Institution */}
                    <p className="text-muted-foreground text-sm sm:text-base font-medium">
                      {edu.institution}
                    </p>

                    {/* Academic Details */}
                    <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-4 text-xs sm:text-sm">

                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Calendar
                          size={16}
                          className="text-primary"
                        />

                        {edu.period}
                      </span>

                      <span className="flex items-center gap-2 px-3 py-1 bg-muted/50 rounded-full">
                        <Award
                          size={16}
                          className="text-primary"
                        />

                        <span className="font-bold text-foreground">
                          {edu.score}
                        </span>
                      </span>

                    </div>
                  </div>
                </div>

                {/* Glow Decoration */}
                <div
                  className={`
                    absolute -bottom-2
                    ${
                      index % 2 === 0
                        ? "left-0"
                        : "right-0"
                    }
                    pointer-events-none w-14 sm:w-20 h-14 sm:h-20
                    bg-${edu.color}/10 rounded-full blur-xl
                    group-hover:bg-${edu.color}/20
                    transition-smooth
                  `}
                ></div>

              </a>
            </div>
          ))}
        </div>

        {/* Academic Excellence */}
        <div className="mt-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-6 sm:p-8 md:p-10 backdrop-blur-sm border border-border/50 shadow-soft animate-fade-in">

          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp
              className="text-primary"
              size={24}
            />

            <h3 className="text-xl sm:text-2xl font-bold">
              Academic Excellence
            </h3>
          </div>

          <p className="text-center text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
            A strong academic foundation in Computer Science and
            Engineering, with a completed specialization in Artificial
            Intelligence and Machine Learning, complemented by practical
            software development experience and continuous learning.
          </p>

        </div>
      </div>
    </section>
  );
};

export default Education;
