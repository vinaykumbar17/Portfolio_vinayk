
import {
  Code2,
  Lightbulb,
  Target,
  Heart,
  Quote,
  Sparkles,
} from "lucide-react";

const About = () => {
  const traits = [
    {
      icon: Target,
      title: "Problem Solver",
      description:
        "Approaching technical challenges with logical thinking, persistence, and practical solutions.",
      gradient: "from-primary to-secondary",
    },
    {
      icon: Lightbulb,
      title: "Continuous Learner",
      description:
        "Exploring modern technologies, development practices, and emerging AI capabilities.",
      gradient: "from-secondary to-accent",
    },
    {
      icon: Code2,
      title: "Development Focused",
      description:
        "Building responsive, reliable, and user-focused applications using modern technologies.",
      gradient: "from-accent to-primary",
    },
    {
      icon: Heart,
      title: "Creative Thinker",
      description:
        "Combining technical knowledge with creativity, design, filmmaking, and storytelling.",
      gradient: "from-primary via-secondary to-accent",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-16 sm:py-20 px-4 overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/3 -left-10 sm:-left-20 w-56 sm:w-80 md:w-96 h-56 sm:h-80 md:h-96 bg-primary/5 rounded-full blur-3xl"></div>

        <div className="absolute bottom-1/3 -right-10 sm:-right-20 w-56 sm:w-80 md:w-96 h-56 sm:h-80 md:h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14 sm:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-xs sm:text-sm font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Get to Know Me</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-5">
            My{" "}
            <span className="gradient-primary bg-clip-text">
              Journey
            </span>
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Professional Story Card */}
          <div className="relative bg-card/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-12 shadow-soft border border-border/50 mb-12 animate-slide-up hover:shadow-glow transition-smooth">

            {/* Quote Icon */}
            <div className="absolute -top-4 -left-4 w-14 sm:w-16 md:w-20 h-14 sm:h-16 md:h-20 gradient-primary rounded-2xl flex items-center justify-center rotate-12 shadow-glow">
              <Quote className="text-white" size={26} />
            </div>

            {/* About Content */}
            <div className="space-y-5 sm:space-y-6 pt-4">
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Hi, I'm{" "}
                <span className="text-primary font-semibold">
                  Vinay Kumbar
                </span>{" "}
                — a Computer Science and Engineering graduate
                specializing in{" "}
                <span className="text-foreground font-medium">
                  Artificial Intelligence and Machine Learning
                </span>
                , passionate about software engineering, full stack
                development, and building intelligent digital solutions.
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                My journey began with a Diploma in Computer Science and
                Engineering, where I developed a strong foundation in
                programming and problem-solving. I continued my education
                with a Bachelor's degree in CSE (AI & ML), expanding my
                knowledge of software development, artificial intelligence,
                and modern computing technologies.
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Through my internships at{" "}
                <span className="text-primary font-semibold">
                  Spherenex Innovation Labs
                </span>{" "}
                and{" "}
                <span className="text-primary font-semibold">
                  Athreya Technologies
                </span>
                , I gained hands-on experience in full stack development,
                working with frontend interfaces, backend systems,
                REST APIs, databases, and real-time applications.
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                I enjoy developing practical applications using Java,
                JavaScript, TypeScript, Python, React.js, Node.js,
                FastAPI, and Firebase. My projects explore AI-powered
                voice interactions, automated content summarization,
                inventory management, and intelligent software solutions.
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Beyond technology, I'm passionate about filmmaking,
                video editing, and visual storytelling. I believe
                creativity and engineering complement each other,
                helping me approach technical challenges with a
                different perspective.
              </p>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                I'm currently seeking opportunities as a{" "}
                <span className="text-primary font-semibold">
                  Software Engineer, Full Stack Developer, or Java Developer
                </span>
                , where I can contribute to meaningful products,
                collaborate with experienced teams, and continue growing
                as a software professional.
              </p>
            </div>

            {/* Decorative Gradient Line */}
            <div className="mt-6 sm:mt-8 h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"></div>
          </div>

          {/* Professional Traits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {traits.map((trait, index) => (
              <div
                key={trait.title}
                className="group relative bg-card/50 backdrop-blur-sm rounded-2xl p-5 sm:p-6 shadow-soft hover:shadow-glow transition-smooth hover:-translate-y-2 animate-slide-up border border-border/50 overflow-hidden"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Hover Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${trait.gradient} opacity-0 group-hover:opacity-5 transition-smooth`}
                ></div>

                <div className="relative z-10">
                  {/* Trait Icon */}
                  <div
                    className={`w-12 sm:w-14 h-12 sm:h-14 bg-gradient-to-br ${trait.gradient} rounded-xl flex items-center justify-center mb-4 shadow-soft group-hover:scale-110 group-hover:rotate-3 transition-smooth`}
                  >
                    <trait.icon
                      className="text-white"
                      size={22}
                    />
                  </div>

                  {/* Trait Title */}
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 group-hover:text-primary transition-smooth">
                    {trait.title}
                  </h3>

                  {/* Trait Description */}
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {trait.description}
                  </p>
                </div>

                {/* Decorative Glow */}
                <div className="absolute -bottom-2 -right-2 w-12 sm:w-16 h-12 sm:h-16 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-smooth"></div>
              </div>
            ))}
          </div>

          {/* Personal Quote Section */}
          <div className="mt-14 sm:mt-16 relative">
            <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 sm:p-10 md:p-12 backdrop-blur-sm border border-border/50 shadow-soft">
              <div className="text-center relative">

                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-10 sm:h-12 gradient-secondary rounded-full flex items-center justify-center shadow-glow">
                  <Sparkles
                    className="text-white animate-pulse"
                    size={20}
                  />
                </div>

                <blockquote className="text-lg sm:text-xl md:text-2xl font-light italic text-foreground pt-4">
                  "Every line of code and every frame I dream of tells a story."
                </blockquote>

                <p className="mt-4 text-sm font-medium text-muted-foreground">
                  — Vinay Kumbar
                </p>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
