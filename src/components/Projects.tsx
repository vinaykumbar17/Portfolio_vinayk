
import {
  Brain,
  Wallet,
  ExternalLink,
  Calendar,
  GitBranch,
  Github,
  Mic,
  Newspaper,
  Package,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      icon: Mic,
      title: "TALKREADY AI",
      description:
        "An AI-powered English speaking and interview preparation platform featuring real-time voice conversations, personalized interview practice, speech analysis, session history, and performance feedback.",
      period: "Oct 2026 – Present",
      status: "In Development",
      technologies: [
        "React.js",
        "TypeScript",
        "Python",
        "FastAPI",
        "Gemini Live API",
        "Firebase",
        "WebSockets",
        "Tailwind CSS",
        "Capacitor",
      ],
      gradient: "from-primary to-secondary",
      highlights: [
        "Real-time AI Voice Conversations",
        "Personalized Interview Practice",
        "Speech Analysis",
        "Performance Tracking",
        "Google Authentication",
      ],
      github: "https://github.com/vinaykumbar17/talkready-ai",
      live: "https://talkready-ai.vercel.app/",
    },
    {
      icon: Newspaper,
      title: "AI News Shorts",
      description:
        "An AI-powered news discovery platform that aggregates news from multiple sources, removes duplicate stories, generates concise AI summaries, and presents content through an interactive short-form news feed.",
      period: "Sep 2026 – Oct 2026",
      status: "Personal Project",
      technologies: [
        "React.js",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Gemini API",
        "RSS Feeds",
        "Tailwind CSS",
      ],
      gradient: "from-secondary to-accent",
      highlights: [
        "AI News Summarization",
        "News Aggregation",
        "Duplicate Detection",
        "Category Classification",
        "Short-form News Feed",
      ],
      github: "https://github.com/vinaykumbar17/ai-news-shorts",
      live: "https://ai-news-shorts-bay.vercel.app/",
    },
    {
      icon: Package,
      title: "Inventory Manager for Small Shops",
      description:
        "A full stack inventory management application developed during my internship at Spherenex Innovation Labs, enabling small businesses to manage products, monitor stock levels, generate bills, and maintain customer records in real time.",
      period: "Feb 2026 – Jun 2026",
      status: "Internship Project",
      technologies: [
        "React.js",
        "JavaScript",
        "Node.js",
        "Firebase",
        "Cloud Firestore",
        "Firebase Authentication",
        "Tailwind CSS",
      ],
      gradient: "from-accent to-primary",
      highlights: [
        "Real-time Inventory Tracking",
        "Product Management",
        "Low-stock Alerts",
        "Billing & Customer Management",
        "Role-based Access Control",
      ],
      github: "https://github.com/vinaykumbar17/Inventory-Manager",
      live: "https://inventory-manager-five-blond.vercel.app/",
    },
    {
      icon: Brain,
      title:
        "Agentic AI for Automated Video Summarization and Subtitle Generation",
      description:
        "A final-year engineering project focused on automating video summarization and subtitle generation using artificial intelligence, natural language processing, and machine learning techniques to improve video content accessibility.",
      period: "Feb 2025 – Nov 2025",
      status: "Major Project",
      technologies: [
        "Python",
        "Artificial Intelligence",
        "Machine Learning",
        "NLP",
        "AI Frameworks",
      ],
      gradient: "from-primary via-secondary to-accent",
      highlights: [
        "Automated Video Summarization",
        "Subtitle Generation",
        "Natural Language Processing",
        "AI-powered Automation",
        "Team-based Development",
      ],
      github: "",
      live: "",
    },
    {
      icon: Wallet,
      title: "Student Budget Tracker",
      description:
        "A full stack personal finance application designed to help students manage daily expenses, track spending habits, monitor budgets, and analyze their monthly financial activities through an intuitive dashboard.",
      period: "Aug 2023 – Oct 2023",
      status: "Personal Project",
      technologies: [
        "React.js",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      gradient: "from-secondary to-primary",
      highlights: [
        "Expense Tracking",
        "Budget Management",
        "Financial Analytics",
        "Interactive Dashboard",
      ],
      github: "https://github.com/vinaykumbar17/student-budget-tracker",
      live: "https://student-budget-tracker-frontend.vercel.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="relative py-16 px-4 bg-muted/30 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-8 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>

        <div className="absolute bottom-1/4 right-8 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-14 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm mb-4">
            <GitBranch className="w-4 h-4" />
            <span>My Work</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured{" "}
            <span className="gradient-primary bg-clip-text">
              Projects
            </span>
          </h2>

          <div className="w-24 h-1 mt-4 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full"></div>
        </div>

        {/* Project Cards */}
        <div className="space-y-8 max-w-5xl mx-auto">

          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-glow hover:-translate-y-1 transition-smooth relative overflow-hidden animate-slide-up"
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >
              {/* Hover Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-smooth pointer-events-none`}
              ></div>

              <div className="relative z-10">

                {/* Icon + Title Side by Side */}
                <div className="flex items-start gap-4 mb-3">

                  {/* Project Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-2xl flex items-center justify-center shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-smooth flex-shrink-0`}
                  >
                    <project.icon
                      size={32}
                      className="text-white"
                    />
                  </div>

                  {/* Title, Status and Date */}
                  <div className="flex-1 min-w-0">

                    <h3 className="text-xl sm:text-2xl font-bold leading-tight group-hover:text-primary transition-smooth">
                      {project.title}
                    </h3>

                    <div className="flex items-center gap-3 flex-wrap mt-1 text-xs sm:text-sm text-muted-foreground">

                      {/* Project Status */}
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-semibold text-xs">
                        {project.status}
                      </span>

                      {/* Project Duration */}
                      <span className="flex items-center gap-1">
                        <Calendar
                          size={14}
                          className="flex-shrink-0"
                        />

                        {project.period}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {project.description}
                </p>

                {/* Project Highlights */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-2.5 py-1 bg-primary/5 border border-primary/20 rounded-full text-xs font-medium"
                    >
                      ✓ {highlight}
                    </span>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-muted/50 border border-border/50 rounded-md text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Action Buttons */}
                {(project.github || project.live) && (
                  <div className="flex flex-wrap items-center gap-3 mt-4">

                    {/* GitHub Button */}
                    {project.github && (
                      <Button
                        asChild
                        variant="outline"
                        className="group/btn"
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github
                            size={16}
                            className="mr-2"
                          />

                          Source Code

                          <ExternalLink
                            size={14}
                            className="ml-2 group-hover/btn:translate-x-1 transition-smooth"
                          />
                        </a>
                      </Button>
                    )}

                    {/* Live Demo Button */}
                    {project.live && (
                      <Button
                        asChild
                        variant="outline"
                        className="group/demo"
                      >
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo

                          <ExternalLink
                            size={16}
                            className="ml-2 group-hover/demo:translate-x-1 transition-smooth"
                          />
                        </a>
                      </Button>
                    )}

                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects */}
        <div className="text-center mt-10 animate-fade-in">
          <Button
            asChild
            variant="outline"
            className="group max-w-full gap-1 px-2 py-5 sm:gap-2 sm:px-6"
          >
            <a
              href="https://github.com/vinaykumbar17?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={18} className="mr-2" />

              View All Projects on GitHub

              <ExternalLink
                size={16}
                className="ml-2 group-hover:translate-x-1 transition-smooth"
              />
            </a>
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Projects;
