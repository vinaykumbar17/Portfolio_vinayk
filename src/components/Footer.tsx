
import { Mail, Linkedin, Github, Heart } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      icon: Mail,
      href: "mailto:vinaykumbar17@gmail.com",
      label: "Email",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/vinay-kumbar-0549a4388/",
      label: "LinkedIn",
    },
    {
      icon: Github,
      href: "https://github.com/vinaykumbar17",
      label: "GitHub",
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer
      id="footer"
      className="bg-card border-t border-border py-12 px-4"
    >
      <div className="container mx-auto">

        <div className="grid md:grid-cols-3 gap-8 mb-8">

          {/* Brand Section */}
          <div>
            <a
              href="#home"
              className="inline-block text-2xl font-bold bg-clip-text mb-4"
            >
              Vinnu
            </a>

            <p className="text-muted-foreground mb-4 text-sm sm:text-base leading-relaxed">
              Software Engineer and Full Stack Developer with
              a background in AI & ML, passionate about building
              intelligent applications, modern digital experiences,
              and practical software solutions.
            </p>

            {/* Social Media Links */}
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={
                    link.href.startsWith("mailto:")
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-muted hover:bg-primary hover:text-white rounded-lg flex items-center justify-center transition-smooth"
                  aria-label={link.label}
                  title={link.label}
                >
                  <link.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">
              Quick Links
            </h4>

            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-smooth text-sm sm:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-4">
              Get in Touch
            </h4>

            <div className="space-y-2 text-muted-foreground text-sm sm:text-base">

              <p>Karnataka, India</p>

              <p>
                <a
                  href="mailto:vinaykumbar17@gmail.com"
                  className="hover:text-primary transition-smooth break-all"
                >
                  vinaykumbar17@gmail.com
                </a>
              </p>

              {/* Employment Availability */}
              <div className="flex items-center gap-2 pt-2">
                <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>

                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>

                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  Open to Work
                </span>
              </div>

              {/* Personal Quote */}
              <p className="text-sm pt-4 italic leading-relaxed">
                "Every line of code and every frame I dream of
                tells a story."
              </p>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 text-center text-muted-foreground">

          <p className="flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base">
            Designed & Developed with

            <Heart
              className="text-primary"
              size={16}
              fill="currentColor"
            />

            by Vinay Kumbar
          </p>

          <p className="text-sm mt-2">
            © {new Date().getFullYear()} Vinnu. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
