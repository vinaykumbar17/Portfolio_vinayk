
import {
  Briefcase,
  Calendar,
  User,
  CheckCircle2,
  Clock,
  Target,
  Sparkles,
  MapPin,
} from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "Full Stack Development Intern",
      company: "Spherenex Innovation Labs",
      location: "Bengaluru, Karnataka",
      period: "Feb 2026 - Jun 2026",
      duration: "4 Months",
      durationLabel: "Hands-on Development",
      mentor: "",
      companyLink: "https://www.spherenex.com/",
      project: "Inventory Manager for Small Shops",
      projectDescription:
        "Developed a full stack inventory management application for small businesses, featuring real-time stock tracking, product management, billing, customer management, low-stock alerts, and role-based access control.",
      focusAreas: [
        "Full Stack Web Development",
        "Firebase Authentication & Firestore",
        "Real-time Database Management",
      ],
      responsibilities: [
        "Developed responsive user interfaces using React.js and JavaScript.",
        "Implemented Firebase Authentication with Admin and Staff role-based access.",
        "Built CRUD operations and real-time inventory tracking using Cloud Firestore.",
        "Developed billing, customer management, bill history, and low-stock alert features.",
      ],
    },
    {
      role: "Full Stack Web Developer Intern",
      company: "Athreya Technologies Pvt. Ltd.",
      location: "Hubballi, Karnataka",
      period: "Feb 2023 - May 2023",
      duration: "640 Hours",
      durationLabel: "Hands-on Development",
      mentor: "Mrs. Ritu Vernekar (Managing Director)",
      companyLink: "https://www.athreyatechnologies.com/",
      project: "Virtual Classroom",
      projectDescription:
        "Contributed to the development of an interactive virtual classroom platform using the MERN stack, focusing on responsive user interfaces, backend integration, and collaborative digital learning features.",
      focusAreas: [
        "Frontend Development",
        "Backend API Integration",
        "Database Management",
      ],
      responsibilities: [
        "Developed responsive frontend components using React.js and Tailwind CSS.",
        "Worked with Node.js and Express.js for backend development and API integration.",
        "Worked with MongoDB for application data storage and management.",
        "Gained practical experience in the full stack software development lifecycle.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-20 px-4 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/3 -right-14 sm:-right-20 w-56 sm:w-72 md:w-96 h-56 sm:h-72 md:h-96 bg-primary/5 rounded-full blur-3xl"></div>

        <div className="absolute bottom-1/3 -left-14 sm:-left-20 w-56 sm:w-72 md:w-96 h-56 sm:h-72 md:h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-xs sm:text-sm font-medium mb-4">
            <Briefcase className="w-4 h-4" />
            <span>Professional Journey</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Professional{" "}
            <span className="gradient-primary bg-clip-text">
              Experience
            </span>
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mt-6"></div>
        </div>

        {/* Experience Cards */}
        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">

          {experiences.map((experience, index) => (
            <div
              key={experience.company}
              className="group relative bg-card/50 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-10 shadow-soft hover:shadow-glow transition-smooth animate-slide-up border border-border/50 overflow-hidden"
              style={{
                animationDelay: `${index * 0.2}s`,
              }}
            >
              {/* Gradient Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-smooth"></div>

              <div className="relative z-10">

                {/* Logo + Text Side by Side */}
                <div className="flex flex-row items-start gap-4 sm:gap-6 mb-8">

                  {/* Logo Block */}
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-smooth">
                    <Briefcase
                      className="text-white"
                      size={32}
                    />

                    <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-smooth"></div>
                  </div>

                  {/* Text Block */}
                  <div className="flex-1 min-w-0">

                    {/* Internship Badge */}
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-semibold mb-3">
                      Internship
                    </div>

                    {/* Role */}
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold group-hover:text-primary transition-smooth mb-2">
                      {experience.role}
                    </h3>

                    {/* Company Name */}
                    <p className="text-base sm:text-lg font-semibold mb-3">
                      {experience.companyLink ? (
                        <a
                          href={experience.companyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-secondary underline underline-offset-4 transition"
                        >
                          {experience.company}
                        </a>
                      ) : (
                        <span className="text-primary">
                          {experience.company}
                        </span>
                      )}
                    </p>

                    {/* Date, Location and Mentor */}
                    <div className="flex flex-wrap items-center gap-3 text-muted-foreground text-xs sm:text-sm">

                      {/* Internship Period */}
                      <span className="flex items-center gap-2 px-3 py-1 bg-muted/50 rounded-full">
                        <Calendar
                          size={16}
                          className="text-primary flex-shrink-0"
                        />

                        <span className="font-medium">
                          {experience.period}
                        </span>
                      </span>

                      {/* Location */}
                      <span className="flex items-center gap-2 px-3 py-1 bg-muted/50 rounded-full">
                        <MapPin
                          size={16}
                          className="text-primary flex-shrink-0"
                        />

                        <span className="font-medium">
                          {experience.location}
                        </span>
                      </span>

                      {/* Mentor */}
                      {experience.mentor && (
                        <span className="flex items-center gap-2 px-3 py-1 bg-muted/50 rounded-full">
                          <User
                            size={16}
                            className="text-primary flex-shrink-0"
                          />

                          <span className="font-medium">
                            {experience.mentor}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Highlight */}
                <div className="relative bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-5 sm:p-6 mb-6 border border-primary/20">

                  <div className="flex items-start gap-4">

                    {/* Project Icon */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 gradient-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Target
                        className="text-white"
                        size={24}
                      />
                    </div>

                    {/* Project Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-base sm:text-lg mb-2 flex items-center gap-2">
                        Key Project: {experience.project}

                        <Sparkles
                          className="text-primary flex-shrink-0"
                          size={16}
                        />
                      </h4>

                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {experience.projectDescription}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

                  {/* Duration Box */}
                  <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-5 sm:p-6 border border-border/50 hover:border-primary/50 transition-smooth hover:-translate-y-1">

                    <div className="flex items-center gap-3 mb-3">
                      <Clock
                        className="text-primary"
                        size={22}
                      />

                      <h5 className="font-semibold">
                        Duration
                      </h5>
                    </div>

                    <p className="text-2xl sm:text-3xl font-bold mb-1">
                      {experience.duration}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {experience.durationLabel}
                    </p>
                  </div>

                  {/* Focus Areas Box */}
                  <div className="bg-gradient-to-br from-secondary/5 to-accent/5 rounded-2xl p-5 sm:p-6 border border-border/50 hover:border-secondary/50 transition-smooth hover:-translate-y-1">

                    <div className="flex items-center gap-3 mb-3">
                      <Target
                        className="text-secondary"
                        size={22}
                      />

                      <h5 className="font-semibold">
                        Key Focus Areas
                      </h5>
                    </div>

                    <ul className="text-sm text-muted-foreground space-y-2">
                      {experience.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-primary flex-shrink-0"
                          />

                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="bg-muted/30 rounded-2xl p-5 sm:p-6 border border-border/50">

                  <h5 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <CheckCircle2
                      className="text-primary flex-shrink-0"
                      size={20}
                    />

                    Responsibilities & Learning
                  </h5>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm sm:text-base">
                    {experience.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <CheckCircle2
                          size={18}
                          className="text-primary flex-shrink-0 mt-1"
                        />

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Decorative Glow */}
              <div className="absolute -bottom-4 -right-4 w-24 sm:w-28 h-24 sm:h-28 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-smooth"></div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
