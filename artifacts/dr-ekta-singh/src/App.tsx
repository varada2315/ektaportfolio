import { useEffect, useRef, useState } from "react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function useIntersectionObserver() {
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
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Research", href: "#research" },
    { label: "Collaborations", href: "#collaborations" },
    { label: "Awards", href: "#awards" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? "bg-white border-b border-[#dde5d8] shadow-[0_1px_3px_rgba(0,0,0,0.06)]" : "bg-white border-b border-[#dde5d8]"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <a href="#home" className="text-[#1a2e1a] font-semibold text-sm tracking-tight">
            Dr. Ekta Singh
          </a>

          <div className="hidden md:flex items-center gap-7">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#4a5e4a] hover:text-[#1a4a1a] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-1 text-[#4a5e4a]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-[#dde5d8] py-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-2 py-2 text-sm text-[#4a5e4a] hover:text-[#1a4a1a]"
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
    <section id="home" className="pt-14 bg-white border-b border-[#dde5d8]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-[220px_1fr] gap-10 items-start">
          {/* Profile Photo */}
          <div className="flex-shrink-0">
            <img
              src={`${BASE}/pic4.jpeg`}
              alt="Dr. Ekta Singh"
              className="w-full max-w-[220px] aspect-[3/4] object-cover object-top border border-[#ccd5c0]"
            />
          </div>

          {/* Profile Info */}
          <div className="pt-1">
            <h1 className="font-serif text-3xl font-bold text-[#1a2e1a] mb-1">
              Dr. Ekta Singh
            </h1>
            <p className="text-[#3a5c3a] text-base font-medium mb-1">
              Assistant Professor – Agronomy
            </p>
            <p className="text-sm text-[#5a7a5a] mb-5">
              Crop Production Technology · Crop Science · Sustainable Agriculture
            </p>

            <div className="w-10 h-px bg-[#8aac7a] mb-5" />

            <p className="text-sm text-[#3a4a3a] leading-relaxed mb-5 max-w-xl">
              Dr. Ekta Singh is an agronomy specialist recognized for her contributions in Crop Production Technology
              and sustainable agricultural systems. She is the recipient of the{" "}
              <span className="font-semibold text-[#1a3a1a]">
                Sir C.V. Raman State Award for Young Scientists in Agronomy (2025)
              </span>
              . Her work focuses on improving crop productivity, sustainable farming practices, and environmental
              stewardship in agriculture.
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "World Research Fellow, UK",
                "FRSB, United Kingdom",
                "Icon of Bihar 2026",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 border border-[#c0d4b0] text-[#3a5a3a] bg-[#f4f8f1]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-semibold tracking-widest uppercase text-[#6a9a5a] mb-2">{label}</p>
      <h2 className="font-serif text-2xl font-bold text-[#1a2e1a]">{title}</h2>
      <div className="w-8 h-0.5 bg-[#8aac7a] mt-3" />
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-[#f8faf6] border-b border-[#dde5d8]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14">
        <FadeIn>
          <SectionHeading label="Academic Profile" title="About Dr. Ekta Singh" />
        </FadeIn>

        <div className="grid md:grid-cols-[2fr_1fr] gap-10">
          <FadeIn delay={100}>
            <div className="space-y-4 text-sm text-[#3a4a3a] leading-relaxed">
              <p>
                Dr. Ekta Singh is a distinguished Indian academician, agronomist, and researcher known for her
                contributions to agricultural science and sustainable farming practices. She serves as an Assistant
                Professor in Agronomy and is dedicated to advancing agricultural innovation for the benefit of
                farmers and society.
              </p>
              <p>
                Her academic excellence and research contributions have earned her several recognitions including
                the prestigious{" "}
                <span className="font-semibold text-[#1a3a1a]">
                  Sir C.V. Raman State Award for Young Scientists in Agronomy
                </span>
                .
              </p>
              <p>
                She was also honored with the{" "}
                <span className="font-semibold text-[#1a3a1a]">
                  Certificate of Excellence (Special Attendee) at the Viksit Bharat Young Leaders Dialogue 2026
                </span>
                , recognizing her engagement with national thought leaders working toward the vision of a
                developed India.
              </p>
              <p>
                Dr. Singh has received international recognition as{" "}
                <span className="font-semibold text-[#1a3a1a]">World Research Fellow (UK)</span> and{" "}
                <span className="font-semibold text-[#1a3a1a]">FRSB (UK)</span>. She has also been honored with
                the title <span className="font-semibold text-[#1a3a1a]">Icon of Bihar 2026</span>.
              </p>
              <p>
                Through her teaching and research, she promotes scientific innovation, sustainable agriculture,
                and farmer-centered development.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className="border border-[#dde5d8] bg-white p-5">
              <h4 className="font-semibold text-[#1a2e1a] text-sm mb-4">Credentials</h4>
              <div className="space-y-3">
                {[
                  { icon: "▸", label: "Assistant Professor, Agronomy" },
                  { icon: "▸", label: "World Research Fellow, UK" },
                  { icon: "▸", label: "FRSB – United Kingdom" },
                  { icon: "▸", label: "Icon of Bihar 2026" },
                  { icon: "▸", label: "Sir C.V. Raman State Awardee" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-2">
                    <span className="text-[#6a9a5a] text-xs mt-0.5 flex-shrink-0">{item.icon}</span>
                    <span className="text-xs text-[#3a4a3a]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ResearchSection() {
  const areas = [
    {
      title: "Crop Physiology",
      desc: "Research on photosynthetic efficiency, nutrient uptake modeling, and yield optimization.",
    },
    {
      title: "Soil–Crop Interaction",
      desc: "Rhizosphere microbiome research and soil fertility management.",
    },
    {
      title: "Sustainable Agronomic Systems",
      desc: "Integrated crop management, conservation tillage, and precision agriculture.",
    },
    {
      title: "Climate-Resilient Agriculture",
      desc: "Research on drought-tolerant varieties and water-use optimization.",
    },
  ];

  const contributions = [
    "Crop physiology research on photosynthetic efficiency and nutrient uptake modeling",
    "Soil–crop interaction research and rhizosphere microbiome analysis",
    "Integrated pest management and conservation tillage",
    "Precision agriculture using remote sensing and IoT monitoring",
    "Climate-resilient cropping systems",
    "Statistical modeling including regression and GIS analysis",
  ];

  return (
    <section id="research" className="bg-white border-b border-[#dde5d8]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14">
        <FadeIn>
          <SectionHeading label="Areas of Focus" title="Research Expertise" />
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-0 border border-[#dde5d8] mb-10">
          {areas.map((area, i) => (
            <FadeIn key={area.title} delay={i * 60}>
              <div className={`p-6 ${i % 2 === 0 ? "border-r border-[#dde5d8]" : ""} ${i < 2 ? "border-b border-[#dde5d8]" : ""}`}>
                <h3 className="font-semibold text-[#1a2e1a] text-sm mb-2">{area.title}</h3>
                <p className="text-sm text-[#4a5e4a] leading-relaxed">{area.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={100}>
          <div>
            <h3 className="font-semibold text-[#1a2e1a] text-sm mb-4 uppercase tracking-wide text-xs">
              Scientific Contributions
            </h3>
            <ul className="space-y-2">
              {contributions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#3a4a3a]">
                  <span className="text-[#6a9a5a] flex-shrink-0 mt-0.5">•</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-[#4a5e4a] leading-relaxed border-t border-[#dde5d8] pt-5">
              Her work advances{" "}
              <span className="font-semibold text-[#1a3a1a]">crop productivity</span>,{" "}
              <span className="font-semibold text-[#1a3a1a]">environmental sustainability</span>, and{" "}
              <span className="font-semibold text-[#1a3a1a]">agronomic innovation</span>.
            </p>
          </div>
        </FadeIn>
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
    <section id="collaborations" className="bg-[#f8faf6] border-b border-[#dde5d8]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14">
        <FadeIn>
          <SectionHeading label="Academic Network" title="Academic Collaborations" />
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {collaborators.map((c, i) => (
            <FadeIn key={c.name} delay={i * 100}>
              <div className="bg-white border border-[#dde5d8]">
                <div className="overflow-hidden">
                  <img
                    src={`${BASE}/${c.image}`}
                    alt={c.name}
                    className="w-full aspect-[4/3] object-cover object-center hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="p-4 border-t border-[#dde5d8]">
                  <h3 className="font-semibold text-[#1a2e1a] text-sm leading-snug mb-1">{c.name}</h3>
                  <p className="text-xs text-[#6a9a5a] font-medium mb-2 leading-snug">{c.role}</p>
                  <p className="text-xs text-[#4a5e4a] leading-relaxed">{c.institution}</p>
                  {c.sub && <p className="text-xs text-[#7a8e7a]">{c.sub}</p>}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function AwardsSection() {
  const awards = [
    {
      title: "Sir C.V. Raman State Award for Young Scientists in Agronomy",
      year: "2025",
      body: "State Government Recognition",
    },
    {
      title: "Certificate of Excellence – Viksit Bharat Young Leaders Dialogue",
      year: "2026",
      body: "Special Attendee Honour",
    },
    {
      title: "World Research Fellow",
      year: "International",
      body: "United Kingdom",
    },
    {
      title: "FRSB – Fellow of the Royal Society of Biology",
      year: "International",
      body: "United Kingdom",
    },
    {
      title: "Icon of Bihar",
      year: "2026",
      body: "State Recognition",
    },
  ];

  return (
    <section id="awards" className="bg-white border-b border-[#dde5d8]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14">
        <FadeIn>
          <SectionHeading label="Honors & Distinctions" title="Awards & Recognition" />
        </FadeIn>

        <div className="space-y-0 border border-[#dde5d8]">
          {awards.map((award, i) => (
            <FadeIn key={award.title} delay={i * 60}>
              <div
                className={`flex items-start gap-5 px-6 py-5 ${
                  i < awards.length - 1 ? "border-b border-[#dde5d8]" : ""
                } hover:bg-[#f8faf6] transition-colors`}
              >
                <div className="flex-shrink-0 text-right min-w-[80px]">
                  <span className="text-xs font-semibold text-[#6a9a5a]">{award.year}</span>
                </div>
                <div className="w-px self-stretch bg-[#dde5d8] flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-[#1a2e1a] text-sm mb-0.5">{award.title}</h3>
                  <p className="text-xs text-[#7a8e7a]">{award.body}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1a2e1a] py-8">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-white/85 font-semibold text-sm font-serif">Dr. Ekta Singh</p>
            <p className="text-white/40 text-xs mt-0.5">Agronomy | Crop Science | Sustainable Agriculture</p>
          </div>
          <div className="flex items-center gap-6">
            {["About", "Research", "Collaborations", "Awards"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs text-white/35 hover:text-white/60 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
          <p className="text-xs text-white/25">© {new Date().getFullYear()}</p>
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
      <Footer />
    </div>
  );
}
