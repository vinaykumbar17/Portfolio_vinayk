
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Send,
  Sparkles,
  MessageCircle,
  Loader2,
} from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import emailjs from "emailjs-com";

const Contact = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const sendingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (sendingRef.current) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    // Form Validation
    if (!name || !email || !message) {
      toast({
        title: "Missing Information",
        description: "Please complete all the required fields.",
        variant: "destructive",
      });

      return;
    }

    sendingRef.current = true;
    setIsSending(true);

    try {
      const response = await emailjs.send(
        "service_i0564xy",
        "template_87lmx7o",
        {
          from_name: name,
          from_email: email,
          message: message,

          sent_time: new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            dateStyle: "medium",
            timeStyle: "short",
          }) + " IST",

          source: "Vinay Kumbar - Personal Portfolio",
        },
        "IEFPbotDEhKuP_ojk"
      );

      if (response.status < 200 || response.status >= 300) {
        throw new Error(`EmailJS returned HTTP ${response.status}`);
      }

      toast({
        title: "Message Sent Successfully!",
        description:
          "Thank you for reaching out. I'll get back to you as soon as possible.",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      toast({
        title: "Unable to Send Message",
        description:
          "Please try again later or contact me directly via email or LinkedIn.",
        variant: "destructive",
      });
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "vinaykumbar17@gmail.com",
      href: "mailto:vinaykumbar17@gmail.com",
      gradient: "from-primary to-secondary",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/vinay-kumbar-0549a4388/",
      gradient: "from-secondary to-accent",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/vinaykumbar17",
      href: "https://github.com/vinaykumbar17",
      gradient: "from-accent to-primary",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Karnataka, India",
      href: null,
      gradient: "from-primary via-secondary to-accent",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-20 px-3 sm:px-4 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-20 w-72 sm:w-96 h-72 sm:h-96 bg-primary/5 rounded-full blur-3xl animate-float"></div>

        <div
          className="absolute bottom-1/4 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-secondary/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="container mx-auto">

        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-sm font-medium mb-3">
            <MessageCircle className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4">
            Let's{" "}
            <span className="gradient-primary bg-clip-text">
              Connect
            </span>
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full mb-3"></div>

          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            I'm open to software engineering opportunities,
            full stack development roles, and exciting project
            collaborations. Feel free to reach out and let's
            build something meaningful together!
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">

          {/* Contact Form */}
          <div className="animate-slide-up">

            <div className="relative bg-card/50 backdrop-blur-sm rounded-3xl p-5 sm:p-8 shadow-soft border border-border/50 hover:shadow-glow transition-smooth">

              {/* Decorative Icon */}
              <div className="absolute -top-4 -right-2 sm:-right-4 w-14 sm:w-16 h-14 sm:h-16 gradient-primary rounded-2xl flex items-center justify-center rotate-12 shadow-glow">
                <Sparkles
                  className="text-white"
                  size={22}
                />
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5 sm:space-y-6 relative z-10"
                aria-busy={isSending}
              >

                {/* Name Field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-semibold mb-1 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    Your Name
                  </label>

                  <Input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    required
                    maxLength={100}
                    disabled={isSending}
                    className="w-full bg-background/50 border-border/50 focus:border-primary transition-smooth text-base md:text-base"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-semibold mb-1 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-secondary"></span>
                    Email Address
                  </label>

                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    required
                    maxLength={254}
                    disabled={isSending}
                    className="w-full bg-background/50 border-border/50 focus:border-primary transition-smooth text-base md:text-base"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-semibold mb-1 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                    Message
                  </label>

                  <Textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me about a job opportunity, project, or collaboration..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        message: e.target.value,
                      })
                    }
                    required
                    rows={5}
                    maxLength={5000}
                    disabled={isSending}
                    className="w-full resize-none bg-background/50 border-border/50 focus:border-primary transition-smooth text-base md:text-base"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSending}
                  className="w-full gradient-primary text-white border-0 shadow-glow hover:scale-105 transition-smooth group text-sm sm:text-base"
                >
                  {isSending ? (
                    <>
                      <Loader2
                        className="mr-2 animate-spin"
                        size={18}
                      />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message

                      <Send
                        className="ml-2 group-hover:translate-x-1 transition-smooth"
                        size={18}
                      />
                    </>
                  )}
                </Button>

              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div
            className="space-y-4 sm:space-y-6 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >

            {/* Contact Info Cards */}
            <div className="grid gap-4">

              {contactInfo.map((info, index) => (
                <div
                  key={info.label}
                  className="group relative bg-card/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-soft hover:shadow-glow transition-smooth border border-border/50 overflow-hidden"
                  style={{
                    animationDelay: `${0.2 + index * 0.1}s`,
                  }}
                >

                  {/* Hover Gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${info.gradient} opacity-0 group-hover:opacity-5 transition-smooth`}
                  ></div>

                  <div className="relative z-10 flex items-center gap-3 sm:gap-4">

                    {/* Contact Icon */}
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${info.gradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-soft`}
                    >
                      <info.icon
                        className="text-white"
                        size={20}
                      />
                    </div>

                    {/* Contact Details */}
                    <div className="flex-1 min-w-0">

                      <p className="font-medium text-xs sm:text-sm text-muted-foreground mb-1">
                        {info.label}
                      </p>

                      {info.href ? (
                        <a
                          href={info.href}
                          target={
                            info.href.startsWith("mailto:")
                              ? undefined
                              : "_blank"
                          }
                          rel="noopener noreferrer"
                          className="text-foreground hover:text-primary transition-smooth break-all font-medium text-sm sm:text-base"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium text-sm sm:text-base">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

            </div>

            {/* Alternative Contact */}
            <div className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm border border-border/50 shadow-soft">

              <div className="flex items-start gap-3 sm:gap-4">

                {/* Alternative Email Icon */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail
                    className="text-white"
                    size={20}
                  />
                </div>

                <div className="min-w-0">

                  <h3 className="text-lg font-bold mb-1 sm:mb-2">
                    Alternative Contact
                  </h3>

                  <p className="text-muted-foreground text-xs sm:text-sm mb-1">
                    Secondary Email:
                  </p>

                  <a
                    href="mailto:mevinnuonline18@gmail.com"
                    className="text-foreground hover:text-primary transition-smooth font-medium text-sm sm:text-base break-all"
                  >
                    mevinnuonline18@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Availability Cards */}
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 sm:gap-4">

              {/* Employment Status */}
              <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-border/50 text-center">

                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                  </span>

                  <span className="text-lg sm:text-2xl font-bold">
                    Open to Work
                  </span>
                </div>

                <div className="text-xs sm:text-sm text-muted-foreground">
                  Career Opportunities
                </div>
              </div>

              {/* Joining Availability */}
              <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-border/50 text-center">

                <div className="text-lg sm:text-2xl font-bold mb-1">
                  Available
                </div>

                <div className="text-xs sm:text-sm text-muted-foreground">
                  Ready to Join
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
