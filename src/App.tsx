import { useState, useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

// Animated background blob component
const AnimatedBlob = ({ className, delay = 0 }: { className?: string; delay?: number }) => {
  return (
    <div
      className={cn(
        "absolute rounded-full blur-3xl opacity-40 animate-pulse",
        className
      )}
      style={{ animationDelay: `${delay}s` }}
    />
  );
};

// Floating shapes background
const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      <AnimatedBlob className="bg-purple-400 w-72 h-72 top-20 -left-20" />
      <AnimatedBlob className="bg-pink-400 w-96 h-96 top-40 right-0" delay={0.5} />
      <AnimatedBlob className="bg-blue-400 w-64 h-64 bottom-20 left-1/4" delay={1} />
      <AnimatedBlob className="bg-emerald-400 w-80 h-80 bottom-0 right-1/3" delay={1.5} />
    </div>
  );
};

// Interactive card component
const InteractiveCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotation({ x: -y * 10, y: x * 10 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      className={cn(
        "transition-transform duration-300 ease-out transform-gpu",
        className
      )}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

// Skill bar with animation
const SkillBar = ({ name, level, color }: { name: string; level: number; color: string }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm font-medium">
        <span className="text-slate-700">{name}</span>
        <span className="text-slate-500">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-1000 ease-out", color)}
          style={{ width: isVisible ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
};

// Project card component
const ProjectCard = ({ title, description, tags, imageColor }: {
  title: string;
  description: string;
  tags: string[];
  imageColor: string;
}) => {
  return (
    <InteractiveCard className="group">
      <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1">
        <div className={`h-40 ${imageColor} relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="h-12 w-12 text-white/40 group-hover:text-white/80 transition-colors duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 3v18" />
              <path d="M15 3v18" />
            </svg>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
          <p className="text-slate-600 text-sm mb-4">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </InteractiveCard>
  );
};

// Nav menu
const NavMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-slate-900">AlexDev</span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-violet-600 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <button className="px-4 py-2 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-full font-medium hover:shadow-lg hover:shadow-violet-200 transition-all duration-200 hover:scale-105">
              Hire Me
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6 text-slate-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              {isOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="w-full px-4 py-2 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-full font-medium">
              Hire Me
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero section with typing effect
const HeroSection = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = [
    "Creative Developer",
    "UI/UX Designer",
    "Problem Solver",
    "Tech Enthusiast"
  ];

  useEffect(() => {
    const currentText = texts[textIndex];
    const timeout = setTimeout(() => {
      if (isDeleting) {
        if (charIndex > 0) {
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        if (charIndex < currentText.length) {
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts]);

  const currentText = texts[textIndex];

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 text-violet-700 rounded-full text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            Available for work
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">Alex</span>
          </h1>
          <div className="h-12 flex items-center">
            <h2 className="text-2xl sm:text-3xl text-slate-600 font-medium">
              <span className="text-violet-600">{currentText}</span>
              <span className="animate-pulse">|</span>
            </h2>
          </div>
          <p className="text-lg text-slate-600 max-w-md">
            I craft beautiful digital experiences that combine stunning design with seamless functionality. Let's build something amazing together.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-violet-200 transition-all duration-200 hover:scale-105">
              View My Work
            </a>
            <a href="#contact" className="px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-full font-semibold hover:border-violet-500 hover:text-violet-600 transition-all duration-200">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative">
            <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-violet-500 via-pink-500 to-orange-400 flex items-center justify-center shadow-2xl shadow-violet-300/30">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-white flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl sm:text-7xl">👨‍💻</span>
                </div>
              </div>
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center animate-bounce">
              <span className="text-2xl">🎨</span>
            </div>
            <div className="absolute -bottom-2 -left-4 w-14 h-14 bg-white rounded-2xl shadow-lg flex items-center justify-center animate-bounce" style={{ animationDelay: '0.2s' }}>
              <span className="text-xl">⚡</span>
            </div>
            <div className="absolute top-1/2 -left-8 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce" style={{ animationDelay: '0.4s' }}>
              <span className="text-lg">🚀</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// About section
const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-slate-900">About <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">Me</span></h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              I'm a passionate developer with over 5 years of experience creating digital products that make a difference. I believe in the power of clean code and beautiful design working together.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sharing knowledge with the developer community.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-violet-600">50+</div>
                <div className="text-slate-500">Projects Completed</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-pink-500">30+</div>
                <div className="text-slate-500">Happy Clients</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-orange-500">5+</div>
                <div className="text-slate-500">Years Experience</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-emerald-500">15+</div>
                <div className="text-slate-500">Awards Won</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <InteractiveCard className="bg-gradient-to-br from-violet-500 via-pink-500 to-orange-400 rounded-3xl p-1">
              <div className="bg-white rounded-3xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Mission-Driven</h3>
                      <p className="text-sm text-slate-500">Creating impact through code</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">💡</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Creative Thinker</h3>
                      <p className="text-sm text-slate-500">Solving problems uniquely</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🤝</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Team Player</h3>
                      <p className="text-sm text-slate-500">Collaboration is key</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🚀</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">Always Learning</h3>
                      <p className="text-sm text-slate-500">Growth mindset</p>
                    </div>
                  </div>
                </div>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>
    </section>
  );
};

// Skills section
const SkillsSection = () => {
  const skills = [
    { name: "React / Next.js", level: 95, color: "bg-cyan-500" },
    { name: "TypeScript", level: 90, color: "bg-blue-500" },
    { name: "Node.js", level: 85, color: "bg-green-500" },
    { name: "Tailwind CSS", level: 92, color: "bg-teal-500" },
    { name: "Python", level: 78, color: "bg-yellow-500" },
    { name: "UI/UX Design", level: 88, color: "bg-pink-500" },
  ];

  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">My <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Skills</span></h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <InteractiveCard className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <span className="text-2xl">💻</span> Technical Skills
            </h3>
            <div className="space-y-5">
              {skills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} color={skill.color} />
              ))}
            </div>
          </InteractiveCard>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "🎨", title: "Creative", desc: "Unique solutions" },
              { icon: "⚡", title: "Fast", desc: "Optimized code" },
              { icon: "🔒", title: "Secure", desc: "Best practices" },
              { icon: "📱", title: "Responsive", desc: "All devices" },
              { icon: "🌐", title: "SEO", desc: "Search friendly" },
              { icon: "🎯", title: "Clean", desc: "Maintainable" },
            ].map((item, i) => (
              <InteractiveCard key={i} className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 shadow-lg shadow-slate-200/30 text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="font-bold text-slate-900">{item.title}</div>
                <div className="text-sm text-slate-500">{item.desc}</div>
              </InteractiveCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Projects section
const ProjectsSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack shopping experience with real-time inventory and payments.",
      tags: ["React", "Node.js", "Stripe"],
      imageColor: "bg-gradient-to-br from-violet-500 to-purple-600"
    },
    {
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates.",
      tags: ["Next.js", "Supabase", "Tailwind"],
      imageColor: "bg-gradient-to-br from-pink-500 to-rose-600"
    },
    {
      title: "Analytics Dashboard",
      description: "Data visualization platform with interactive charts and reports.",
      tags: ["TypeScript", "D3.js", "Python"],
      imageColor: "bg-gradient-to-br from-cyan-500 to-blue-600"
    },
    {
      title: "Social Media App",
      description: "Mobile-first social platform with stories and live streaming.",
      tags: ["React Native", "Firebase", "GraphQL"],
      imageColor: "bg-gradient-to-br from-orange-500 to-amber-600"
    },
    {
      title: "AI Chat Assistant",
      description: "Intelligent chatbot powered by machine learning models.",
      tags: ["Python", "TensorFlow", "FastAPI"],
      imageColor: "bg-gradient-to-br from-emerald-500 to-teal-600"
    },
    {
      title: "Portfolio Generator",
      description: "Automated portfolio builder with customizable templates.",
      tags: ["Vue.js", "Node.js", "MongoDB"],
      imageColor: "bg-gradient-to-br from-indigo-500 to-violet-600"
    },
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">Projects</span></h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            A selection of my recent work that showcases my skills and passion.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact section with interactive form
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Get In <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">Touch</span></h2>
          <p className="text-slate-600 text-lg">
            Have a project in mind? Let's create something amazing together.
          </p>
        </div>

        <InteractiveCard className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="bg-gradient-to-br from-violet-600 via-pink-500 to-orange-400 p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
              <p className="text-violet-100 mb-6">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📧</span>
                  <span>alex@example.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📱</span>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📍</span>
                  <span>San Francisco, CA</span>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((social) => (
                  <button key={social} className="w-10 h-10 bg-white/20 rounded-full hover:bg-white/30 transition-colors flex items-center justify-center">
                    <span className="text-sm font-medium">{social[0]}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="p-8">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-8">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                  <p className="text-slate-600">Thanks for reaching out. I'll get back to you soon!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition-all"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition-all"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-500 focus:ring-2 focus:ring-violet-200 outline-none transition-all resize-none"
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-violet-200 transition-all duration-200 hover:scale-[1.02]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </InteractiveCard>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="py-8 px-4 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="font-bold">AlexDev</span>
        </div>
        <p className="text-slate-400 text-sm">
          © 2024 AlexDev. Crafted with ❤️ and lots of ☕
        </p>
      </div>
    </footer>
  );
};

// Main App component
export function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <FloatingShapes />
      <NavMenu />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
