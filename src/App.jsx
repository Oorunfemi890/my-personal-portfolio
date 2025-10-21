import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code,
  Server,
  Palette,
  ChevronDown,
  Briefcase,
} from "lucide-react";

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "contact",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    frontend: [
      "React.js",
      "JavaScript (ES6+)",
      "Typescript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
    backend: ["Node.js", "Express.js", "REST APIs", "Postgres"],
    tools: ["Git", "GitHub", "VS Code", "Postman", "Docker", "GitLab"],
  };

  const projects = [
    {
      title: "RCCG Admin Dashboard",
      description:
        "Live production application that I currently manage and maintain. A comprehensive admin dashboard built for RCCG church management operations with modern web technologies.",
      tech: ["React.js", "Node.js", "Tailwind CSS"],
      link: "https://rccg-centre-admin-dashboard.netlify.app/",
      status: "Live & Maintained",
      isLive: true,
    },
    {
      title: "Telex Integration Project",
      description:
        "Contributed to Telex.org during HNG Internship, working on API integrations and full-stack features for seamless communication platform functionality.",
      tech: ["React.js", "Express.js", "REST APIs"],
      link: "https://github.com/telexintegrations",
      status: "HNG Project",
      isLive: true,
    },
    {
      title: "GitHub Portfolio Projects",
      description:
        "Collection of full-stack MERN applications featuring responsive design, RESTful API integrations, and modern UI/UX patterns. Explore more on my GitHub profile.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
      link: "https://github.com/Oorunfemi890",
      status: "Open Source",
      isLive: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div
              className={`text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent transition-all duration-700 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
            >
              Ayomide.dev
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-10 xl:gap-12">
              {[
                "home",
                "about",
                "skills",
                "projects",
                "experience",
                "contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-purple-400 transition-colors relative text-base font-medium ${
                    activeSection === item ? "text-purple-400" : "text-gray-300"
                  }`}
                >
                  {item}
                  {activeSection === item && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse" />
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white hover:text-purple-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-slate-800/95 backdrop-blur-md border-t border-purple-500/20">
            <div className="px-4 py-4 space-y-2">
              {[
                "home",
                "about",
                "skills",
                "projects",
                "experience",
                "contact",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-3 capitalize hover:bg-purple-500/20 rounded-lg transition-colors text-base font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full max-w-5xl mx-auto text-center">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              Olorunfemi Ayomide
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-3 sm:mb-4">
              Full Stack Developer
            </p>
            <p className="text-base sm:text-lg text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto">
              Building responsive and dynamic web applications with modern
              technologies. Passionate about creating scalable solutions that
              make a difference.
            </p>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
              <a
                href="https://github.com/Oorunfemi890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 sm:px-7 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all hover:scale-105 text-sm sm:text-base font-medium"
              >
                <Github size={20} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/olorunfemi-ayomide-54062929a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 sm:px-7 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all hover:scale-105 text-sm sm:text-base font-medium"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
              <button
                onClick={() => scrollToSection("contact")}
                className="flex items-center gap-2 px-5 sm:px-7 py-3 border-2 border-purple-400 hover:bg-purple-400/20 rounded-lg transition-all hover:scale-105 text-sm sm:text-base font-medium"
              >
                <Mail size={20} /> Contact Me
              </button>
            </div>
          </div>
        </div>

        {/* Bouncing icon positioned at the bottom center */}
        <button
          onClick={() => scrollToSection("about")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-purple-400 hover:text-purple-300 transition-colors"
        >
          <ChevronDown size={32} />
        </button>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full max-w-6xl mx-auto">
          {/* Increased margin below header for better spacing */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>

          {/* Added consistent gap between the boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
            {/* Professional Summary Box */}
            <div className="bg-slate-800/50 backdrop-blur-sm p-10 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 flex flex-col justify-center items-center text-center min-h-[280px]">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">
                Professional Summary
              </h3>
              <p className="text-base text-gray-300 leading-relaxed">
                Passionate and self-driven Full Stack Developer with solid
                knowledge in building responsive and dynamic web applications. I
                demonstrate effective collaboration in team environments and am
                a quick learner highly motivated to build scalable and efficient
                solutions.
              </p>
            </div>

            {/* Quick Links Box */}
            <div className="bg-slate-800/50 backdrop-blur-sm p-10 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 flex flex-col justify-center items-center text-center min-h-[280px]">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">
                Quick Links
              </h3>
              <div className="space-y-4 w-full">
                <a
                  href="https://github.com/Oorunfemi890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 text-gray-300 hover:text-purple-400 transition-colors group"
                >
                  <Github size={20} className="flex-shrink-0" />
                  <span className="text-base">View My GitHub Portfolio</span>
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>

                <a
                  href="https://linkedin.com/in/olorunfemi-ayomide-54062929a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 text-gray-300 hover:text-blue-400 transition-colors group"
                >
                  <Linkedin size={20} className="flex-shrink-0" />
                  <span className="text-base">Connect on LinkedIn</span>
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>

                <a
                  href="mailto:olorunfemiayomide045@gmail.com"
                  className="flex items-center justify-center gap-3 text-gray-300 hover:text-pink-400 transition-colors group"
                >
                  <Mail size={20} className="flex-shrink-0" />
                  <span className="text-base">Send me an Email</span>
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-screen flex items-center justify-center py-24 sm:py-28 px-6 sm:px-8 lg:px-10 bg-slate-900/50"
      >
        <div className="w-full max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-24 sm:mb-28 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 sm:gap-12">
            {/* Frontend */}
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-12 rounded-2xl border border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-105 flex flex-col justify-center items-center text-center min-h-[280px]">
              <div className="flex flex-col items-center gap-3 mb-6">
                <Palette className="text-purple-400" size={28} />
                <h3 className="text-xl sm:text-2xl font-bold text-purple-300">
                  Frontend
                </h3>
              </div>
              <ul className="space-y-3">
                {skills.frontend.map((skill, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-center gap-2 text-sm sm:text-base text-gray-300"
                  >
                    <span className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend */}
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm p-12 rounded-2xl border border-blue-500/30 hover:border-blue-500/60 transition-all hover:scale-105 flex flex-col justify-center items-center text-center min-h-[280px]">
              <div className="flex flex-col items-center gap-3 mb-6">
                <Server className="text-blue-400" size={28} />
                <h3 className="text-xl sm:text-2xl font-bold text-blue-300">
                  Backend
                </h3>
              </div>
              <ul className="space-y-3">
                {skills.backend.map((skill, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-center gap-2 text-sm sm:text-base text-gray-300"
                  >
                    <span className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"></span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="bg-gradient-to-br from-pink-600/20 to-purple-600/20 backdrop-blur-sm p-12 rounded-2xl border border-pink-500/30 hover:border-pink-500/60 transition-all hover:scale-105 flex flex-col justify-center items-center text-center min-h-[280px] sm:col-span-2 lg:col-span-1">
              <div className="flex flex-col items-center gap-3 mb-6">
                <Code className="text-pink-400" size={28} />
                <h3 className="text-xl sm:text-2xl font-bold text-pink-300">
                  Tools
                </h3>
              </div>
              <ul className="space-y-3">
                {skills.tools.map((skill, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-center gap-2 text-sm sm:text-base text-gray-300"
                  >
                    <span className="w-2 h-2 bg-pink-400 rounded-full flex-shrink-0"></span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center py-20 sm:py-24 px-6 sm:px-8 lg:px-10 bg-slate-900/50"
      >
        <div className="w-full max-w-6xl mx-auto">
          {/* Section Header */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-16 sm:mb-20 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          {/* Project Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-10 sm:p-12 rounded-2xl border border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 flex flex-col justify-center items-center text-center min-h-[300px]"
              >
                {/* Project Header */}
                <div className="mb-5">
                  <h3 className="text-2xl sm:text-3xl font-bold text-purple-300 mb-3">
                    {project.title}
                  </h3>
                  <span
                    className={`inline-block text-xs sm:text-sm px-3 py-1 rounded-full border ${
                      project.isLive
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-blue-500/20 text-blue-400 border-blue-500/30"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed max-w-md">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs sm:text-sm bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Project Button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg text-sm sm:text-base font-semibold text-white transition-all hover:scale-105 shadow-lg shadow-purple-500/20"
                >
                  {project.isLive ? "View Live Project" : "View on GitHub"}{" "}
                  <ExternalLink size={18} />
                </a>
              </div>
            ))}
          </div>

          {/* GitHub Link */}
          <div className="mt-16 sm:mt-20 text-center">
            <a
              href="https://github.com/Oorunfemi890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all hover:scale-105 text-sm sm:text-base font-semibold text-white"
            >
              <Github size={20} /> View All Projects on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="min-h-screen flex items-center justify-center py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
      >
        <div className="w-full max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Experience & Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-slate-800/50 backdrop-blur-sm p-6 sm:p-7 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 flex items-center min-h-[180px]">
              <div className="flex items-start gap-3">
                <Briefcase
                  className="text-purple-400 flex-shrink-0 mt-1"
                  size={24}
                />
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-pink-400 mb-2">
                    HNG Internship Program
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    Participated in real-world projects under strict deadlines.
                    Contributed to Telex.org integration features and
                    demonstrated excellent performance in problem-solving and
                    team collaboration.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-6 sm:p-7 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 flex items-center min-h-[180px]">
              <div className="flex items-start gap-3">
                <Code
                  className="text-purple-400 flex-shrink-0 mt-1"
                  size={24}
                />
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-pink-400 mb-2">
                    Cloudedge
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    Certified Frontend Developer - Completed comprehensive
                    training in modern frontend technologies and best practices.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-6 sm:p-7 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 flex items-center min-h-[180px]">
              <div className="flex items-start gap-3">
                <Server
                  className="text-purple-400 flex-shrink-0 mt-1"
                  size={24}
                />
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-pink-400 mb-2">
                    Zartalent Academy
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    Completed Backend Development Program - Gained expertise in
                    server-side technologies, APIs, and database management.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm p-6 sm:p-7 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 flex items-center min-h-[180px]">
              <div className="flex items-start gap-3">
                <Palette
                  className="text-purple-400 flex-shrink-0 mt-1"
                  size={24}
                />
                <div className="flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-pink-400 mb-2">
                    Current Role
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                    Managing and maintaining RCCG Admin Dashboard - A live
                    production application serving church management operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-base sm:text-xl text-gray-300 mb-10 sm:mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <a
              href="mailto:olorunfemiayomide045@gmail.com"
              className="flex flex-col items-center justify-center gap-3 bg-slate-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 min-h-[200px]"
            >
              <Mail className="text-purple-400" size={32} />
              <div>
                <h3 className="font-semibold mb-1 text-base sm:text-lg">
                  Email
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 break-all">
                  olorunfemiayomide045@gmail.com
                </p>
              </div>
            </a>
            <a
              href="tel:+2349035393810"
              className="flex flex-col items-center justify-center gap-3 bg-slate-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 min-h-[200px]"
            >
              <Phone className="text-purple-400" size={32} />
              <div>
                <h3 className="font-semibold mb-1 text-base sm:text-lg">
                  Phone
                </h3>
                <p className="text-xs sm:text-sm text-gray-400">
                  +234 903 539 3810
                </p>
              </div>
            </a>
            <div className="flex flex-col items-center justify-center gap-3 bg-slate-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-purple-500/20 min-h-[200px]">
              <MapPin className="text-purple-400" size={32} />
              <div>
                <h3 className="font-semibold mb-1 text-base sm:text-lg">
                  Location
                </h3>
                <p className="text-xs sm:text-sm text-gray-400">
                  Lagos, Nigeria
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-purple-500/20 py-6 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-6xl mx-auto text-center">
          <p className="text-sm sm:text-base text-gray-400 mb-3">
            © 2024 Olorunfemi Ayomide. Built with React & Tailwind CSS
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/Oorunfemi890"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/olorunfemi-ayomide-54062929a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:olorunfemiayomide045@gmail.com"
              className="text-gray-400 hover:text-pink-400 transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
