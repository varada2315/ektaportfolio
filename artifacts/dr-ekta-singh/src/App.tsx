import { useEffect, useRef, useState } from "react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function useIntersectionObserver(options = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, ...options }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Research", href: "#research" },
    { label: "Collaborations", href: "#collaborations" },
    { label: "Awards", href: "#awards" },
    { label: "Vision", href: "#vision" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[hsl(40,25%,88%)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[hsl(152,42%,27%)] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2C8 2 4 6 4 10c0 3 2 6 4 8l4 4 4-4c2-2 4-5 4-8 0-4-4-8-8-8z" fill="currentColor" opacity="0.9"/>
                <circle cx="12" cy="10" r="3" fill="white" opacity="0.9"/>
              </svg>
            </div>
            <span className={`font-semibold text-sm tracking-wide transition-colors ${scrolled ? "text-[hsl(150,20%,12%)]" : "text-white"}`}>
              Dr. Ekta Singh
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-[hsl(152,42%,38%)] ${
                  scrolled ? "text-[hsl(150,15%,35%)]" : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden p-2 ${scrolled ? "text-[hsl(150,20%,12%)]" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-[hsl(40,25%,88%)] py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-2.5 text-sm text-[hsl(150,15%,35%)] hover:text-[hsl(152,42%,27%)] hover:bg-[hsl(120,12%,96%)]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(152,42%,18%)] via-[hsl(148,38%,22%)] to-[hsl(155,35%,15%)]" />

      {/* Botanical pattern overlay */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Radial gradient for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-[hsl(155,45%,8%)/60%]" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 py-24 pt-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-[hsl(85,60%,55%)]" />
              <span className="text-xs font-medium text-white/80 tracking-widest uppercase">Agronomy Specialist</span>
            </div>

            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 fade-in-up">
              Dr. Ekta Singh
            </h1>

            <div className="h-0.5 w-16 bg-[#b8860b] mb-6" />

            <p className="text-lg text-white/75 leading-relaxed mb-4 max-w-lg fade-in-up fade-in-up-delay-1">
              Assistant Professor · Agronomy Specialist · Agricultural Researcher
            </p>

            <p className="text-base text-white/65 leading-relaxed mb-8 max-w-lg fade-in-up fade-in-up-delay-2">
              Recognized for outstanding contributions in Crop Production Technology and Crop Science.
              Recipient of the{" "}
              <span className="text-[#d4a017] font-medium">
                Sir C.V. Raman State Award for Young Scientists in Agronomy (2025)
              </span>
              . Her research focuses on crop productivity, sustainable farming systems, and environmentally
              responsible agricultural innovation.
            </p>

            <div className="flex flex-wrap gap-3 fade-in-up fade-in-up-delay-3">
              <a
                href="#research"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[hsl(152,42%,27%)] hover:bg-[hsl(152,42%,32%)] text-white text-sm font-medium transition-all duration-200 border border-white/10"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" />
                </svg>
                Research Expertise
              </a>
              <a
                href="#awards"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#b8860b]/60 hover:border-[#b8860b] bg-[#b8860b]/10 hover:bg-[#b8860b]/20 text-[#d4a017] text-sm font-medium transition-all duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                </svg>
                Awards & Recognition
              </a>
            </div>

            {/* Stats row */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-white/10 fade-in-up fade-in-up-delay-4">
              <div>
                <div className="text-2xl font-bold text-white">5+</div>
                <div className="text-xs text-white/50 mt-0.5 tracking-wide">Major Awards</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">3</div>
                <div className="text-xs text-white/50 mt-0.5 tracking-wide">International Fellows</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">ICAR</div>
                <div className="text-xs text-white/50 mt-0.5 tracking-wide">Collaborations</div>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-full border border-white/10" />
              <div className="absolute -inset-8 rounded-full border border-white/5" />

              {/* Gold accent arc */}
              <div className="absolute -top-2 -right-2 w-24 h-24 rounded-full border-2 border-[#b8860b]/40" />
              <div className="absolute -bottom-2 -left-2 w-16 h-16 rounded-full border border-[hsl(85,60%,55%)]/30" />

              <div className="w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl relative">
                <img
                  src={`${BASE}/pic4.jpeg`}
                  alt="Dr. Ekta Singh"
                  className="w-full h-full object-cover object-top scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(152,42%,18%)]/20 to-transparent" />
              </div>

              {/* Floating credential badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5">
                <span className="text-xs font-medium text-white tracking-wide">World Research Fellow · UK</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[hsl(45,30%,97%)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            {/* Left column - heading */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[hsl(152,42%,38%)] mb-3 block">
                  Academic Profile
                </span>
                <h2 className="font-serif text-4xl font-bold text-[hsl(150,20%,12%)] leading-tight mb-6">
                  About<br />Dr. Ekta Singh
                </h2>
                <div className="h-0.5 w-12 bg-[#b8860b] mb-6" />
                <p className="text-sm text-[hsl(150,15%,42%)] leading-relaxed">
                  A distinguished Indian academician, agronomist, and researcher advancing the frontiers of agricultural science.
                </p>

                {/* Credential chips */}
                <div className="mt-8 flex flex-col gap-3">
                  {[
                    { icon: "🎓", label: "Assistant Professor, Agronomy" },
                    { icon: "🌍", label: "World Research Fellow, UK" },
                    { icon: "🏅", label: "FRSB, United Kingdom" },
                    { icon: "⭐", label: "Icon of Bihar 2026" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 bg-white border border-[hsl(40,25%,88%)] rounded-lg px-4 py-2.5 shadow-sm">
                      <span className="text-base">{item.icon}</span>
                      <span className="text-sm font-medium text-[hsl(150,20%,20%)]">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - content */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white rounded-2xl border border-[hsl(40,25%,88%)] p-8 shadow-sm">
                <p className="text-[hsl(150,15%,28%)] leading-relaxed text-base mb-5">
                  Dr. Ekta Singh is a distinguished Indian academician, agronomist, and researcher known for her contributions
                  to agricultural science, research, and sustainable farming practices. She serves as an Assistant Professor
                  in Agronomy and is dedicated to advancing agricultural innovation and knowledge for the benefit of farmers
                  and society.
                </p>
                <p className="text-[hsl(150,15%,28%)] leading-relaxed text-base mb-5">
                  Her academic excellence and impactful research have earned her several recognitions including the prestigious{" "}
                  <span className="text-[hsl(152,42%,27%)] font-semibold">
                    Sir C.V. Raman State Award for Young Scientists in Agronomy
                  </span>.
                </p>
                <p className="text-[hsl(150,15%,28%)] leading-relaxed text-base mb-5">
                  She was honored with the{" "}
                  <span className="font-semibold text-[hsl(150,20%,18%)]">Certificate of Excellence (Special Attendee)</span>{" "}
                  at the Viksit Bharat Young Leaders Dialogue 2026, recognizing her engagement with national thought leaders
                  working toward the vision of a developed India.
                </p>
                <p className="text-[hsl(150,15%,28%)] leading-relaxed text-base">
                  Dr. Singh has received international recognition as a{" "}
                  <span className="font-semibold text-[hsl(150,20%,18%)]">World Research Fellow (UK)</span> and{" "}
                  <span className="font-semibold text-[hsl(150,20%,18%)]">FRSB (UK)</span>. She has also been honored with
                  the title <span className="font-semibold text-[hsl(150,20%,18%)]">Icon of Bihar 2026</span>. Through her
                  teaching, research, and public engagement, she promotes scientific innovation in agriculture, sustainable
                  resource management, and farmer-centric development.
                </p>
              </div>

              {/* Quote block */}
              <div className="bg-[hsl(152,42%,27%)] rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-4 right-6 text-white/10 font-serif text-8xl leading-none select-none">"</div>
                <p className="text-white/90 text-lg font-serif leading-relaxed italic relative z-10">
                  Bridging modern agricultural research with practical farming applications to strengthen rural livelihoods
                  and promote a sustainable, farmer-centric future.
                </p>
                <div className="mt-4 text-white/50 text-sm font-medium">— Dr. Ekta Singh</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const researchAreas = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    title: "Crop Physiology",
    description: "Research on photosynthetic efficiency, nutrient uptake modeling, and yield optimization under diverse agro-climatic conditions.",
    tags: ["Photosynthesis", "Yield Optimization", "Nutrient Dynamics"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 17l4-8 4 5 3-3 4 6"/>
        <path d="M3 21h18"/>
        <path d="M7 9a2 2 0 100-4 2 2 0 000 4z" opacity="0.6"/>
      </svg>
    ),
    title: "Soil–Crop Interaction",
    description: "Rhizosphere microbiome studies, soil fertility management, and nutrient cycling for enhanced crop production.",
    tags: ["Rhizosphere", "Soil Microbiome", "Fertility Management"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22c-4.97 0-9-2.69-9-6V8l9-4 9 4v8c0 3.31-4.03 6-9 6z"/>
        <path d="M12 14V8m0 0L9 9.5M12 8l3 1.5"/>
      </svg>
    ),
    title: "Sustainable Agronomic Systems",
    description: "Integrated crop management, conservation tillage, and precision agriculture for long-term sustainability.",
    tags: ["Integrated Management", "Conservation Tillage", "Precision Agronomy"],
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v6M8 4l4 4 4-4"/>
        <path d="M3 12c0 4.97 4.03 9 9 9s9-4.03 9-9"/>
        <path d="M12 12a3 3 0 100-6 3 3 0 000 6z" opacity="0.5"/>
      </svg>
    ),
    title: "Climate-Resilient Agriculture",
    description: "Research on drought-tolerant crops, water-use optimization, and biodiversity protection in changing climate scenarios.",
    tags: ["Drought Tolerance", "Water Efficiency", "Biodiversity"],
  },
];

function ResearchSection() {
  return (
    <section id="research" className="py-24 bg-[hsl(120,12%,95%)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[hsl(152,42%,38%)] mb-3 block">
              Areas of Focus
            </span>
            <h2 className="font-serif text-4xl font-bold text-[hsl(150,20%,12%)] mb-4">
              Research Expertise
            </h2>
            <div className="h-0.5 w-12 bg-[#b8860b] mx-auto mb-4" />
            <p className="text-[hsl(150,15%,42%)] max-w-xl mx-auto text-base">
              Advancing agricultural science through rigorous, field-validated research across four interconnected domains.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {researchAreas.map((area, i) => (
            <AnimatedSection key={area.title}>
              <div
                className="bg-white border border-[hsl(40,25%,88%)] rounded-2xl p-7 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[hsl(152,42%,27%)]/8 text-[hsl(152,42%,27%)] flex items-center justify-center group-hover:bg-[hsl(152,42%,27%)] group-hover:text-white transition-all duration-300">
                    {area.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[hsl(150,20%,12%)] text-lg mb-2">{area.title}</h3>
                    <p className="text-[hsl(150,15%,40%)] text-sm leading-relaxed mb-4">{area.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded-md bg-[hsl(120,12%,93%)] text-[hsl(152,42%,27%)] font-medium border border-[hsl(120,12%,87%)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Scientific Contributions */}
        <AnimatedSection>
          <div className="mt-12 bg-white border border-[hsl(40,25%,88%)] rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[hsl(35,55%,42%)]/10 text-[hsl(35,55%,42%)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-[hsl(150,20%,12%)] text-xl">Scientific Contributions</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                "Crop physiology research on photosynthetic efficiency and phenological optimization",
                "Soil-crop interaction and rhizosphere microbiome analysis",
                "Sustainable agronomic systems including integrated pest management",
                "Precision agriculture using remote sensing and IoT monitoring",
                "Climate-resilient agronomy focusing on drought tolerance and water efficiency",
                "Statistical modeling including regression and GIS-based agricultural analysis",
              ].map((contrib) => (
                <div key={contrib} className="flex items-start gap-3 py-2.5 border-b border-[hsl(40,25%,92%)] last:border-0 md:last:border-0">
                  <div className="w-5 h-5 rounded-full bg-[hsl(152,42%,27%)]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[hsl(152,42%,27%)]" />
                  </div>
                  <p className="text-sm text-[hsl(150,15%,32%)] leading-snug">{contrib}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-[hsl(150,15%,42%)] leading-relaxed border-t border-[hsl(40,25%,92%)] pt-5">
              Her work advances <strong className="text-[hsl(150,20%,18%)]">crop productivity</strong>,{" "}
              <strong className="text-[hsl(150,20%,18%)]">environmental sustainability</strong>, and{" "}
              <strong className="text-[hsl(150,20%,18%)]">scientific innovation in agronomy</strong>.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

const collaborators = [
  {
    image: "pic1.jpeg",
    name: "Dr. Nagendra Kumar Singh (N.K. Singh)",
    role: "National Professor, Dr. B.P. Pal Chair and JC Bose National Fellow",
    institution: "ICAR – National Institute for Plant Biotechnology",
    sub: "Indian Agricultural Research Institute (IARI), New Delhi",
  },
  {
    image: "pic2.jpeg",
    name: "Dr. S. Solomon",
    role: "Former Vice Chancellor",
    institution: "CSA University, Kanpur",
    sub: "",
  },
  {
    image: "pic3.jpeg",
    name: "Dr. Dinesh Kumar Singh",
    role: "Director",
    institution: "Indian Sugarcane Research Institute",
    sub: "Lucknow",
  },
];

function CollaborationsSection() {
  return (
    <section id="collaborations" className="py-24 bg-[hsl(45,30%,97%)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[hsl(152,42%,38%)] mb-3 block">
              Academic Network
            </span>
            <h2 className="font-serif text-4xl font-bold text-[hsl(150,20%,12%)] mb-4">
              Academic Collaborations
            </h2>
            <div className="h-0.5 w-12 bg-[#b8860b] mx-auto mb-4" />
            <p className="text-[hsl(150,15%,42%)] max-w-xl mx-auto text-base">
              Working alongside distinguished scientists and researchers at premier Indian agricultural institutions.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {collaborators.map((collab, i) => (
            <AnimatedSection key={collab.name}>
              <div className="bg-white border border-[hsl(40,25%,88%)] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={`${BASE}/${collab.image}`}
                    alt={collab.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(152,42%,10%)]/70 via-transparent to-transparent" />

                  {/* Number badge */}
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                    <span className="text-xs font-bold text-[hsl(152,42%,27%)]">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-[hsl(150,20%,12%)] text-base leading-snug mb-1.5">{collab.name}</h3>
                  <p className="text-xs text-[hsl(152,42%,35%)] font-medium mb-2">{collab.role}</p>
                  <div className="pt-3 border-t border-[hsl(40,25%,92%)]">
                    <p className="text-xs text-[hsl(150,15%,40%)] leading-relaxed">{collab.institution}</p>
                    {collab.sub && <p className="text-xs text-[hsl(150,15%,50%)]">{collab.sub}</p>}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

const awards = [
  {
    icon: "🏆",
    title: "Sir C.V. Raman State Award",
    subtitle: "Young Scientists in Agronomy",
    year: "2025",
    description: "Prestigious state-level recognition for outstanding scientific contributions in the field of agronomy.",
    tier: "gold",
  },
  {
    icon: "🎖",
    title: "Certificate of Excellence",
    subtitle: "Viksit Bharat Young Leaders Dialogue",
    year: "2026",
    description: "Special Attendee recognition for engagement with national thought leaders toward Viksit Bharat.",
    tier: "silver",
  },
  {
    icon: "🌍",
    title: "World Research Fellow",
    subtitle: "United Kingdom",
    year: "International",
    description: "International fellowship recognizing excellence in agricultural research and scientific contribution.",
    tier: "gold",
  },
  {
    icon: "📜",
    title: "FRSB",
    subtitle: "Fellow of the Royal Society of Biology, UK",
    year: "International",
    description: "Prestigious fellowship from the Royal Society of Biology, United Kingdom.",
    tier: "silver",
  },
  {
    icon: "⭐",
    title: "Icon of Bihar",
    subtitle: "State Recognition",
    year: "2026",
    description: "Honored as an Icon of Bihar in recognition of exemplary contributions to science and society.",
    tier: "gold",
  },
];

function AwardsSection() {
  return (
    <section id="awards" className="py-24 bg-[hsl(152,42%,18%)] relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: "32px 32px",
      }} />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[hsl(85,50%,65%)] mb-3 block">
              Honors & Distinctions
            </span>
            <h2 className="font-serif text-4xl font-bold text-white mb-4">
              Awards & Recognition
            </h2>
            <div className="h-0.5 w-12 bg-[#b8860b] mx-auto mb-4" />
            <p className="text-white/55 max-w-xl mx-auto text-base">
              A testament to sustained excellence in agronomic research and scientific leadership.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {awards.map((award) => (
            <AnimatedSection key={award.title}>
              <div className={`rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-0.5 ${
                award.tier === "gold"
                  ? "bg-[#b8860b]/10 border-[#b8860b]/30 hover:border-[#b8860b]/50"
                  : "bg-white/5 border-white/10 hover:border-white/20"
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
                    award.tier === "gold" ? "bg-[#b8860b]/20" : "bg-white/10"
                  }`}>
                    {award.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className="font-semibold text-white text-sm leading-tight">{award.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ml-2 flex-shrink-0 ${
                        award.tier === "gold"
                          ? "bg-[#b8860b]/20 text-[#d4a017]"
                          : "bg-white/10 text-white/50"
                      }`}>
                        {award.year}
                      </span>
                    </div>
                    <p className="text-xs text-[hsl(85,50%,65%)] font-medium mb-2">{award.subtitle}</p>
                    <p className="text-xs text-white/45 leading-relaxed">{award.description}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section id="vision" className="py-24 bg-[hsl(45,30%,97%)]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[hsl(152,42%,38%)] mb-3 block">
                Research Philosophy
              </span>
              <h2 className="font-serif text-4xl font-bold text-[hsl(150,20%,12%)] mb-4 leading-tight">
                Vision for Sustainable Agriculture
              </h2>
              <div className="h-0.5 w-12 bg-[#b8860b] mb-8" />

              <div className="space-y-5 text-[hsl(150,15%,32%)] text-base leading-relaxed">
                <p>
                  Dr. Ekta Singh's work bridges the gap between modern agricultural research and practical farming
                  applications. Her research aims to strengthen rural livelihoods, promote sustainable agriculture,
                  and support farmer-centric development.
                </p>
                <p>
                  She continues to inspire young researchers, scholars, and agricultural professionals through her
                  scientific leadership and dedication to innovation.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { value: "Research", label: "Driven" },
                  { value: "Farmer", label: "Centric" },
                  { value: "Future", label: "Focused" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="text-center bg-white border border-[hsl(40,25%,88%)] rounded-xl py-4 px-2"
                  >
                    <div className="font-serif font-bold text-[hsl(152,42%,27%)] text-base">{item.value}</div>
                    <div className="text-xs text-[hsl(150,15%,50%)] mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: "🌱",
                  title: "Sustainable Innovation",
                  desc: "Integrating traditional agronomic wisdom with cutting-edge scientific methods for resilient farming systems.",
                },
                {
                  icon: "🤝",
                  title: "Farmer Partnership",
                  desc: "Translating laboratory insights into practical solutions that directly benefit farming communities.",
                },
                {
                  icon: "📊",
                  title: "Data-Driven Agronomy",
                  desc: "Employing precision tools, remote sensing, and statistical modeling for evidence-based agricultural recommendations.",
                },
                {
                  icon: "🌿",
                  title: "Environmental Stewardship",
                  desc: "Championing conservation agriculture practices that protect biodiversity and preserve natural resources for future generations.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 bg-white border border-[hsl(40,25%,88%)] rounded-xl p-5 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-[hsl(120,12%,93%)] flex items-center justify-center text-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[hsl(150,20%,15%)] text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-[hsl(150,15%,42%)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Research", href: "#research" },
    { label: "Collaborations", href: "#collaborations" },
    { label: "Awards", href: "#awards" },
  ];

  return (
    <footer className="bg-[hsl(150,20%,12%)] py-12 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-[hsl(152,42%,27%)] flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M12 2C8 2 4 6 4 10c0 3 2 6 4 8l4 4 4-4c2-2 4-5 4-8 0-4-4-8-8-8z" fill="currentColor" opacity="0.9"/>
                  <circle cx="12" cy="10" r="3" fill="white" opacity="0.9"/>
                </svg>
              </div>
              <span className="font-semibold text-white text-sm">Dr. Ekta Singh</span>
            </div>
            <p className="text-xs text-white/35 tracking-wide">
              Agronomy · Crop Science · Sustainable Agriculture
            </p>
          </div>

          {/* Nav */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-white/35 hover:text-white/65 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-xs text-white/25">
            © {new Date().getFullYear()} Dr. Ekta Singh
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ResearchSection />
      <CollaborationsSection />
      <AwardsSection />
      <VisionSection />
      <Footer />
    </div>
  );
}
