import { useEffect, useRef, useState } from "react";
import { Switch, Route, Router as WouterRouter, Link, useLocation } from "wouter";
import CollaborationsPage from "./pages/CollaborationsPage";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function useIntersectionObserver(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
}

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <div ref={ref} className={`transition-all duration-600 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const isCollabPage = location === "/gallery";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const alwaysSolid = isCollabPage;
  const solid = alwaysSolid || scrolled;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${solid ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#d8e5cc]" : "bg-transparent"}`}>
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className={`font-serif font-semibold text-base transition-colors ${solid ? "text-[#1a3020]" : "text-white"}`}>
            Dr. Ekta Singh
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {[
              { label: "Home", href: "/#home" },
              { label: "About", href: "/#about" },
              { label: "Research", href: "/#research" },
              { label: "Gallery", href: "/gallery" },
              { label: "Awards", href: "/#awards" },
              { label: "Memberships", href: "/#memberships" },
            ].map((link) => (
              <a
                key={link.label}
                href={`${BASE}${link.href}`}
                className={`text-sm transition-colors ${
                  (isCollabPage && link.label === "Gallery")
                    ? "text-[#5a8a3a] font-medium"
                    : solid
                    ? "text-[#3a5040] hover:text-[#1a3020]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button className={`md:hidden p-1 ${solid ? "text-[#3a5040]" : "text-white"}`} onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 12h18M3 6h18M3 18h18" />}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-[#d8e5cc] py-2">
            {[
              { label: "Home", href: "/#home" },
              { label: "About", href: "/#about" },
              { label: "Research", href: "/#research" },
              { label: "Gallery", href: "/gallery" },
              { label: "Awards", href: "/#awards" },
              { label: "Memberships", href: "/#memberships" },
            ].map((link) => (
              <a key={link.label} href={`${BASE}${link.href}`} className="block px-3 py-2.5 text-sm text-[#3a5040] hover:text-[#1a3020] hover:bg-[#f4f8f0]" onClick={() => setMenuOpen(false)}>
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
    <section id="home" className="relative min-h-[92vh] flex items-center bg-[#1a3020] overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.5) 60px, rgba(255,255,255,0.5) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(255,255,255,0.5) 60px, rgba(255,255,255,0.5) 61px)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-[#8aac6a]" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-24 pt-32 w-full">
        <div className="grid md:grid-cols-[1fr_280px] gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-[#8aac6a]" />
              <span className="text-[#8aac6a] text-xs font-semibold tracking-[0.2em] uppercase">Agronomy · Crop Science</span>
            </div>

            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Dr. Ekta Singh
            </h1>
            <p className="text-[#a8c898] text-lg mb-6 font-medium">Assistant Professor – Agronomy</p>
            <div className="h-px w-full max-w-sm bg-white/10 mb-7" />

            <p className="text-white/65 text-base leading-relaxed max-w-lg mb-8">
              Recognized for outstanding contributions in Crop Production Technology and Crop Science.
              Recipient of the{" "}
              <span className="text-[#c8d8a0] font-medium">Sir C.V. Raman State Award for Young Scientists in Agronomy (2025)</span>.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#research" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8aac6a] hover:bg-[#7a9c5a] text-white text-sm font-medium transition-colors">
                View Research
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href={`${BASE}/gallery`} className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/25 text-white/75 hover:text-white hover:border-white/50 text-sm transition-colors">
                Gallery
              </a>
            </div>

            <div className="grid grid-cols-3 gap-0 mt-12 border-t border-white/10 pt-8">
              {[
                { num: "5+", label: "Awards" },
                { num: "UK", label: "World Research Fellow" },
                { num: "ICAR", label: "Collaborations" },
              ].map((stat) => (
                <div key={stat.label} className="pr-6">
                  <div className="font-serif text-2xl font-bold text-white mb-0.5">{stat.num}</div>
                  <div className="text-[#7a9c7a] text-xs">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-[#8aac6a]" />
              <div className="absolute -bottom-3 -left-3 w-16 h-16 border-b-2 border-l-2 border-[#8aac6a]/50" />
              <img src={`${BASE}/pic4.jpeg`} alt="Dr. Ekta Singh" className="w-full aspect-[3/4] object-cover object-top grayscale-[15%]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-[200px_1fr] gap-12">
          <FadeIn>
            <div className="md:pt-1.5">
              <div className="hidden md:block">
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7aaa5a] mb-4">01</p>
                <h2 className="font-serif text-2xl font-bold text-[#1a3020]">About</h2>
                <div className="w-px h-12 bg-[#8aac6a]/40 mt-4" />
              </div>
              <div className="md:hidden mb-6">
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7aaa5a] mb-1">01</p>
                <h2 className="font-serif text-2xl font-bold text-[#1a3020]">About</h2>
                <div className="w-8 h-0.5 bg-[#8aac6a] mt-3" />
              </div>
            </div>
          </FadeIn>

          <div className="space-y-6">
            <FadeIn delay={80}>
              <p className="text-[#334a33] leading-relaxed">
                Dr. Ekta Singh is a distinguished Indian academician, agronomist, and researcher known for her
                contributions to agricultural science and sustainable farming practices. She serves as an Assistant
                Professor in Agronomy and is dedicated to advancing agricultural innovation for the benefit of
                farmers and society.
              </p>
            </FadeIn>
            <FadeIn delay={140}>
              <p className="text-[#334a33] leading-relaxed">
                Her academic excellence and research contributions have earned her several recognitions including the
                prestigious{" "}
                <span className="font-semibold text-[#1a3020]">Sir C.V. Raman State Award for Young Scientists in Agronomy</span>.
                She was also honored with the{" "}
                <span className="font-semibold text-[#1a3020]">Certificate of Excellence (Special Attendee) at the Viksit Bharat Young Leaders Dialogue 2026</span>.
              </p>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="text-[#334a33] leading-relaxed">
                Dr. Singh has received international recognition as{" "}
                <span className="font-semibold text-[#1a3020]">World Research Fellow (UK)</span> and{" "}
                <span className="font-semibold text-[#1a3020]">FRSB (UK)</span>. She has also been honored with the
                title <span className="font-semibold text-[#1a3020]">Icon of Bihar 2026</span>.
              </p>
            </FadeIn>
            <FadeIn delay={260}>
              <div className="flex flex-wrap gap-2 pt-2">
                {["Assistant Professor, Agronomy", "World Research Fellow, UK", "FRSB – United Kingdom", "Icon of Bihar 2026", "Sir C.V. Raman Awardee"].map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1.5 bg-[#f2f7ed] border border-[#c4d8b4] text-[#3a5a30]">{tag}</span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResearchSection() {
  const areas = [
    { num: "01", title: "Crop Physiology", desc: "Research on photosynthetic efficiency, nutrient uptake modeling, and yield optimization." },
    { num: "02", title: "Soil–Crop Interaction", desc: "Rhizosphere microbiome research and soil fertility management." },
    { num: "03", title: "Sustainable Agronomic Systems", desc: "Integrated crop management, conservation tillage, and precision agriculture." },
    { num: "04", title: "Climate-Resilient Agriculture", desc: "Research on drought-tolerant varieties and water-use optimization." },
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
    <section id="research" className="bg-[#f4f8f0]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <FadeIn>
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7aaa5a] mb-1">02</p>
            <h2 className="font-serif text-2xl font-bold text-[#1a3020]">Research Expertise</h2>
            <div className="w-8 h-0.5 bg-[#8aac6a] mt-3" />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-px bg-[#d4e8c4] border border-[#d4e8c4] mb-12">
          {areas.map((area, i) => (
            <FadeIn key={area.title} delay={i * 70}>
              <div className="bg-white p-7 hover:bg-[#f8fbf5] transition-colors group">
                <div className="flex items-start gap-4">
                  <span className="font-serif text-3xl font-bold text-[#d4e8c4] group-hover:text-[#8aac6a] transition-colors leading-none mt-1">{area.num}</span>
                  <div>
                    <h3 className="font-semibold text-[#1a3020] mb-2">{area.title}</h3>
                    <p className="text-sm text-[#4a6040] leading-relaxed">{area.desc}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={100}>
          <div className="bg-[#1a3020] px-8 py-8">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8aac6a] mb-5">Scientific Contributions</h3>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-2.5">
              {contributions.map((c) => (
                <div key={c} className="flex items-start gap-3">
                  <span className="text-[#8aac6a] flex-shrink-0 mt-1 text-xs">→</span>
                  <span className="text-white/70 text-sm leading-relaxed">{c}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/45 border-t border-white/10 pt-5">
              Her work advances <span className="text-[#a8c898] font-medium">crop productivity</span>,{" "}
              <span className="text-[#a8c898] font-medium">environmental sustainability</span>, and{" "}
              <span className="text-[#a8c898] font-medium">agronomic innovation</span>.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function CollaborationsPreview() {
  return (
    <section id="collaborations" className="bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <FadeIn>
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7aaa5a] mb-1">03</p>
              <h2 className="font-serif text-2xl font-bold text-[#1a3020]">Academic Collaborations</h2>
              <div className="w-8 h-0.5 bg-[#8aac6a] mt-3" />
            </div>
            <a href={`${BASE}/gallery`} className="hidden md:inline-flex items-center gap-2 text-sm text-[#3a5a30] hover:text-[#1a3020] border-b border-[#8aac6a]/40 pb-0.5 transition-colors">
              View gallery
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </FadeIn>

        {/* Preview strip — 3 images side by side */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {[
            { img: "pic1.jpeg", name: "Dr. N.K. Singh", role: "National Professor, ICAR-NIPB, IARI New Delhi" },
            { img: "collab1.jpeg", name: "Dr. U.S. Gautam & Dr. A.K. Singh", role: "Ex. Vice Chancellors, BAUT & CSA University" },
            { img: "collab4.jpeg", name: "Dr. J. Singh & Dr. T.K. Srivastava", role: "Principal Scientists, UPCSR & ICAR-IISR" },
          ].map((item, i) => (
            <FadeIn key={item.img} delay={i * 80}>
              <div className="group overflow-hidden border border-[#d4e8c4]">
                <div className="overflow-hidden aspect-[4/3]">
                  <img src={`${BASE}/${item.img}`} alt={item.name} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
                <div className="p-4 border-t border-[#d4e8c4]">
                  <p className="font-semibold text-[#1a3020] text-xs leading-snug">{item.name}</p>
                  <p className="text-xs text-[#7a9070] mt-0.5 leading-snug">{item.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={200}>
          <a href={`${BASE}/gallery`} className="md:hidden inline-flex items-center gap-2 text-sm text-[#3a5a30] hover:text-[#1a3020] border-b border-[#8aac6a]/40 pb-0.5 transition-colors">
            View gallery →
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function AwardsSection() {
  const awards = [
    { title: "Sir C.V. Raman State Award for Young Scientists in Agronomy", year: "2025", body: "State Government Recognition", highlight: true },
    { title: "Certificate of Excellence – Viksit Bharat Young Leaders Dialogue", year: "2026", body: "Special Attendee Honour", highlight: false },
    { title: "World Research Fellow", year: "International", body: "United Kingdom", highlight: true },
    { title: "FRSB – Fellow of the Royal Society of Biology", year: "International", body: "United Kingdom", highlight: false },
    { title: "Icon of Bihar", year: "2026", body: "State Recognition", highlight: true },
  ];

  return (
    <section id="awards" className="bg-[#1a3020]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <FadeIn>
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#8aac6a] mb-1">04</p>
            <h2 className="font-serif text-2xl font-bold text-white">Awards & Recognition</h2>
            <div className="w-8 h-0.5 bg-[#8aac6a] mt-3" />
          </div>
        </FadeIn>

        <div className="space-y-0">
          {awards.map((award, i) => (
            <FadeIn key={award.title} delay={i * 70}>
              <div className={`flex items-start gap-6 py-5 border-b border-white/8 hover:bg-white/[0.04] transition-colors px-2 -mx-2 ${i === 0 ? "border-t border-white/8" : ""}`}>
                <div className="flex-shrink-0 w-24 text-right">
                  <span className={`text-xs font-semibold ${award.highlight ? "text-[#8aac6a]" : "text-white/35"}`}>{award.year}</span>
                </div>
                <div className="flex-shrink-0 w-px self-stretch bg-white/10" />
                <div className="flex-1">
                  <h3 className="text-white/90 text-sm font-medium leading-snug mb-0.5">{award.title}</h3>
                  <p className="text-white/35 text-xs">{award.body}</p>
                </div>
                {award.highlight && <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#8aac6a] mt-1.5" />}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function MembershipsSection() {
  const memberships = [
    "Indian Society of Soil Science (ISSS)",
    "Indian Society of Agricultural Engineers (ISAE)",
    "Indian Society of Crop Improvement (ISCI)",
    "National Academy of Agricultural Sciences (NAAS)",
    "Indian Science Congress Association (ISCA)",
    "Indian Ecological Society",
    "American Society of Agronomy",
    "Crop Science Society of American",
    "Soil Science Society of America",
    "Indian Institute of Public Administration"
  ];

  return (
    <section id="memberships" className="bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20">
        <FadeIn>
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7aaa5a] mb-1">05</p>
            <h2 className="font-serif text-2xl font-bold text-[#1a3020]">Memberships</h2>
            <div className="w-8 h-0.5 bg-[#8aac6a] mt-3" />
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-1">
          {memberships.map((membership, i) => (
            <FadeIn key={membership} delay={i * 40}>
              <div className="flex items-start gap-4 py-4 border-b border-[#edf5e5]">
                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#8aac6a] mt-2" />
                <p className="text-[#3a5040] text-sm leading-relaxed">{membership}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section className="bg-[#f4f8f0] border-t border-[#d4e8c4]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-[1fr_1px_1fr] gap-0">
          <FadeIn>
            <div className="md:pr-12 mb-10 md:mb-0">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#7aaa5a] mb-4">Research Philosophy</p>
              <blockquote className="font-serif text-xl text-[#1a3020] leading-relaxed">
                "Bridging modern agricultural research with practical farming applications to strengthen rural livelihoods and promote a sustainable, farmer-centric future."
              </blockquote>
              <p className="text-[#7a9070] text-sm mt-4">— Dr. Ekta Singh</p>
            </div>
          </FadeIn>

          <div className="hidden md:block w-px bg-[#d4e8c4] mx-12" />

          <FadeIn delay={120}>
            <div className="space-y-4">
              {[
                { icon: "↗", label: "Sustainable Innovation", desc: "Merging traditional agronomic knowledge with modern precision tools." },
                { icon: "◎", label: "Farmer Partnership", desc: "Translating research into practical, field-applicable solutions." },
                { icon: "⊞", label: "Environmental Stewardship", desc: "Championing conservation practices and biodiversity preservation." },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="text-[#8aac6a] font-mono text-sm mt-0.5 flex-shrink-0">{item.icon}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-[#1a3020] mb-0.5">{item.label}</h4>
                    <p className="text-xs text-[#5a7040] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111e11] py-8">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <p className="text-white/80 font-serif font-semibold text-sm">Dr. Ekta Singh</p>
            <p className="text-white/35 text-xs mt-0.5">Agronomy | Crop Science | Sustainable Agriculture</p>
          </div>
          <div className="flex items-center gap-6">
            {[
              { label: "About", href: "/#about" },
              { label: "Research", href: "/#research" },
              { label: "Gallery", href: "/gallery" },
              { label: "Awards", href: "/#awards" },
              { label: "Memberships", href: "/#memberships" },
            ].map((link) => (
              <a key={link.label} href={`${BASE}${link.href}`} className="text-xs text-white/30 hover:text-white/55 transition-colors">{link.label}</a>
            ))}
          </div>
          <p className="text-xs text-white/20">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ResearchSection />
      <CollaborationsPreview />
      <AwardsSection />
      <MembershipsSection />
      <VisionSection />
      <Footer />
    </>
  );
}

function CollaborationsLayout() {
  return (
    <>
      <CollaborationsPage />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Navbar />
      <Switch>
        <Route path="/gallery" component={CollaborationsLayout} />
        <Route path="/" component={HomePage} />
      </Switch>
    </WouterRouter>
  );
}
