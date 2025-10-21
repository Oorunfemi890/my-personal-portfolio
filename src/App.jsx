import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Server, Palette, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    frontend: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
    backend: ['Node.js', 'Express.js', 'REST APIs'],
    tools: ['Git', 'GitHub', 'VS Code']
  };

  const projects = [
    {
      title: 'RCCG Admin Dashboard',
      description: 'Currently managing and maintaining a comprehensive admin dashboard for RCCG. Built with modern web technologies for efficient church management operations.',
      tech: ['React.js', 'Node.js', 'Tailwind CSS'],
      link: '#',
      status: 'Live & Maintained'
    },
    {
      title: 'Full Stack Web Applications',
      description: 'Multiple MERN stack applications featuring responsive design, RESTful API integrations, and modern UI/UX patterns.',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      link: 'https://github.com/Oorunfemi890',
      status: 'Portfolio'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className={`text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              Ayomide.dev
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-purple-400 transition-colors relative ${
                    activeSection === item ? 'text-purple-400' : 'text-gray-300'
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
              className="md:hidden text-white hover:text-purple-400 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-md border-t border-purple-500/20">
            <div className="px-4 py-4 space-y-3">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-2 capitalize hover:bg-purple-500/20 rounded-lg transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              Olorunfemi Ayomide
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300 mb-4">Full Stack Developer</p>
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Building responsive and dynamic web applications with modern technologies.
              Passionate about creating scalable solutions that make a difference.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a
                href="https://github.com/Oorunfemi890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all hover:scale-105"
              >
                <Github size={20} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/olorunfemi-ayomide-54062929a"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all hover:scale-105"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
              <button
                onClick={() => scrollToSection('contact')}
                className="flex items-center gap-2 px-6 py-3 border-2 border-purple-400 hover:bg-purple-400/20 rounded-lg transition-all hover:scale-105"
              >
                <Mail size={20} /> Contact Me
              </button>
            </div>
            <button
              onClick={() => scrollToSection('about')}
              className="animate-bounce text-purple-400 hover:text-purple-300 transition-colors"
            >
              <ChevronDown size={32} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Professional Summary</h3>
              <p className="text-gray-300 leading-relaxed">
                Passionate and self-driven Full Stack Developer with solid knowledge in building responsive 
                and dynamic web applications. I demonstrate effective collaboration in team environments and 
                am a quick learner highly motivated to build scalable and efficient solutions.
              </p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105">
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Experience</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-pink-400">HNG Internship Program</h4>
                  <p className="text-gray-400 text-sm">Participated in real-world projects under strict deadlines</p>
                </div>
                <div>
                  <h4 className="font-semibold text-pink-400">iSchool - Frontend Development</h4>
                  <p className="text-gray-400 text-sm">Certified Frontend Developer</p>
                </div>
                <div>
                  <h4 className="font-semibold text-pink-400">Zartalent Academy - Backend Development</h4>
                  <p className="text-gray-400 text-sm">Completed Backend Development Program</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-8 rounded-xl border border-purple-500/30 hover:border-purple-500/60 transition-all hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Palette className="text-purple-400" size={32} />
                <h3 className="text-2xl font-bold">Frontend</h3>
              </div>
              <ul className="space-y-3">
                {skills.frontend.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-300">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm p-8 rounded-xl border border-blue-500/30 hover:border-blue-500/60 transition-all hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Server className="text-blue-400" size={32} />
                <h3 className="text-2xl font-bold">Backend</h3>
              </div>
              <ul className="space-y-3">
                {skills.backend.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-300">
                    <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-pink-600/20 to-purple-600/20 backdrop-blur-sm p-8 rounded-xl border border-pink-500/30 hover:border-pink-500/60 transition-all hover:scale-105">
              <div className="flex items-center gap-3 mb-6">
                <Code className="text-pink-400" size={32} />
                <h3 className="text-2xl font-bold">Tools</h3>
              </div>
              <ul className="space-y-3">
                {skills.tools.map((skill, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-300">
                    <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-purple-400">{project.title}</h3>
                  <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30">
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-sm bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                >
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto w-full text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="mailto:olorunfemiayomide045@gmail.com"
              className="flex flex-col items-center gap-4 bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105"
            >
              <Mail className="text-purple-400" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-sm text-gray-400">olorunfemiayomide045@gmail.com</p>
              </div>
            </a>
            <a
              href="tel:+2349035393810"
              className="flex flex-col items-center gap-4 bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105"
            >
              <Phone className="text-purple-400" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-sm text-gray-400">+234 903 539 3810</p>
              </div>
            </a>
            <div className="flex flex-col items-center gap-4 bg-slate-800/50 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20">
              <MapPin className="text-purple-400" size={32} />
              <div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-sm text-gray-400">Lagos, Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-purple-500/20 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Olorunfemi Ayomide. Built with React & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}