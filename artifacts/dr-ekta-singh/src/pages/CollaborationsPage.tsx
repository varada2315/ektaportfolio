import { useEffect, useRef, useState } from "react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

function useIntersectionObserver() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.06 }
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

type Collaborator = {
  image: string;
  people: { name: string; role: string; institution: string }[];
  noCaption?: boolean;
};

const allCollaborations: Collaborator[] = [
  {
    image: "collab1.jpeg",
    people: [
      { name: "Dr. U.S. Gautam", role: "Ex. Vice Chancellor", institution: "Banda University of Agriculture & Technology (BAUT), Banda" },
      { name: "Dr. Anand Kumar Singh", role: "Ex. Vice Chancellor", institution: "Chandra Shekhar Azad University of Agriculture & Technology (CSA), Kanpur" },
    ],
  },
  {
    image: "collab2.jpeg",
    people: [
      { name: "Dr. Anil Kumar Singh", role: "Director Research", institution: "Rajendra Prasad Central Agricultural University (RPCAU), Pusa, Samastipur, Bihar" },
    ],
  },
  {
    image: "collab3.jpeg",
    people: [
      { name: "Dr. Anil Kumar Singh", role: "Director Research", institution: "Rajendra Prasad Central Agricultural University (RPCAU), Pusa, Samastipur, Bihar" },
      { name: "Dr. S. Solomon", role: "Ex. Vice Chancellor", institution: "Chandra Shekhar Azad University of Agriculture & Technology, Kanpur" },
    ],
  },
  {
    image: "collab4.jpeg",
    people: [
      { name: "Dr. J. Singh", role: "Principal Scientist / Ex. Director", institution: "Uttar Pradesh Council of Sugarcane Research (UPCSR), Shahjahanpur" },
      { name: "Dr. T.K. Srivastava", role: "Principal Scientist", institution: "Indian Sugarcane Research Institute (ICAR-IISR), Lucknow" },
    ],
  },
  {
    image: "pic1.jpeg",
    people: [
      { name: "Dr. Nagendra Kumar Singh (N.K. Singh)", role: "National Professor, Dr. B.P. Pal Chair & JC Bose National Fellow", institution: "ICAR – National Institute for Plant Biotechnology, IARI, New Delhi" },
    ],
  },
  {
    image: "pic3.jpeg",
    people: [
      { name: "Dr. Dinesh Kumar Singh", role: "EX - Director", institution: "Indian Sugarcane Research Institute (ICAR - ISRI)" },
    ],
  },
  {
    image: "collab5.jpeg",
    people: [],
    noCaption: true,
  },
  {
    image: "collab6.jpeg",
    people: [],
    noCaption: true,
  },
];

function CollabCard({ collab, index }: { collab: Collaborator; index: number }) {
  const isWide = index === 0 || index === 3;
  return (
    <FadeIn delay={index * 60} className={isWide ? "md:col-span-2" : ""}>
      <div className="group bg-white border border-[#d4e8c4] overflow-hidden hover:shadow-md transition-all duration-300">
        {/* Image */}
        <div className={`overflow-hidden ${isWide ? "aspect-[16/7]" : "aspect-[4/3]"}`}>
          <img
            src={`${BASE}/${collab.image}`}
            alt={collab.noCaption ? "Academic collaboration" : collab.people.map(p => p.name).join(" & ")}
            className="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-500"
          />
        </div>

        {/* Caption */}
        {!collab.noCaption && collab.people.length > 0 && (
          <div className="p-5 border-t border-[#d4e8c4]">
            {collab.people.map((person, i) => (
              <div key={person.name} className={i > 0 ? "mt-3 pt-3 border-t border-[#edf5e5]" : ""}>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 rounded-full bg-[#8aac6a] flex-shrink-0 mt-2" />
                  <div>
                    <p className="font-semibold text-[#1a3020] text-sm leading-snug">{person.name}</p>
                    <p className="text-xs text-[#5a7a50] mt-0.5">{person.role}</p>
                    <p className="text-xs text-[#7a9070] leading-relaxed mt-0.5">{person.institution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </FadeIn>
  );
}

export default function CollaborationsPage() {
  const [activeTab, setActiveTab] = useState<"collaborations" | "awards" | "fieldwork">("collaborations");

  const fieldworkImages = [
    "fieldwork/field1.jpeg",
    "fieldwork/field2.jpeg",
    "fieldwork/field3.jpeg",
    "fieldwork/field4.jpeg",
    "fieldwork/field5.jpeg",
    "fieldwork/field6.jpeg",
  ];

  const awardsImages = [
    "awards/award2.jpeg",
    "awards/award3.jpeg",
    "awards/award4.jpeg",
  ];

  return (
    <div className="min-h-screen bg-[#f4f8f0]">
      {/* Page hero band */}
      <div className="bg-[#1a3020] pt-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14">
          <FadeIn>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-6 bg-[#8aac6a]" />
              <span className="text-[#8aac6a] text-xs font-semibold tracking-[0.2em] uppercase">Gallery & Honors</span>
            </div>
            <h1 className="font-serif text-4xl font-bold text-white mb-3">Gallery</h1>
            <p className="text-white/55 text-sm max-w-lg leading-relaxed">
              A visual journey of Dr. Ekta Singh's academic collaborations with distinguished scientists, and moments of recognition and awards.
            </p>
          </FadeIn>
        </div>

        {/* Stat strip */}
        <div className="border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-3 divide-x divide-white/10">
              {[
                { val: "8+", label: "Distinguished Scientists" },
                { val: "ICAR", label: "National Institutes" },
                { val: "VCs", label: "University Chancellors" },
              ].map((s) => (
                <div key={s.label} className="py-5 px-6 first:pl-0">
                  <div className="font-serif text-xl font-bold text-white">{s.val}</div>
                  <div className="text-[#7aaa6a] text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#d4e8c4] bg-white sticky top-16 z-40">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setActiveTab("collaborations")}
              className={`py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "collaborations"
                  ? "border-[#8aac6a] text-[#1a3020]"
                  : "border-transparent text-[#5a7a50] hover:text-[#1a3020]"
              }`}
            >
              Academic Collaborators
            </button>
            <button
              onClick={() => setActiveTab("awards")}
              className={`py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "awards"
                  ? "border-[#8aac6a] text-[#1a3020]"
                  : "border-transparent text-[#5a7a50] hover:text-[#1a3020]"
              }`}
            >
              Awards
            </button>
            <button
              onClick={() => setActiveTab("fieldwork")}
              className={`py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "fieldwork"
                  ? "border-[#8aac6a] text-[#1a3020]"
                  : "border-transparent text-[#5a7a50] hover:text-[#1a3020]"
              }`}
            >
              Field Work
            </button>
          </div>
        </div>
      </div>

      {/* Gallery content */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-14 min-h-[50vh]">
        {activeTab === "collaborations" && (
          <div className="grid md:grid-cols-2 gap-5">
            {allCollaborations.map((collab, i) => (
              <CollabCard key={collab.image} collab={collab} index={i} />
            ))}
          </div>
        )}

        {activeTab === "awards" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {awardsImages.map((img, i) => (
              <FadeIn key={img} delay={i * 60}>
                <div className="group bg-white border border-[#d4e8c4] overflow-hidden hover:shadow-md transition-all duration-300">
                  <div className="overflow-hidden aspect-[4/3] flex items-center justify-center p-3 bg-white">
                    <img
                      src={`${BASE}/${img}`}
                      alt={`Award ${i + 1}`}
                      className="w-full h-full object-contain object-center group-hover:scale-[1.025] transition-transform duration-500"
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        {activeTab === "fieldwork" && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {fieldworkImages.map((img, i) => (
              <FadeIn key={img} delay={i * 60}>
                <div className="group bg-[#f8fbf5] border border-[#d4e8c4] overflow-hidden hover:shadow-md transition-all duration-300">
                  <div className="overflow-hidden aspect-[4/5] flex items-center justify-center">
                    <img
                      src={`${BASE}/${img}`}
                      alt={`Field work ${i + 1}`}
                      className="w-full h-full object-contain p-2 group-hover:scale-[1.025] transition-transform duration-500"
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}

        {/* Back link */}
        <FadeIn delay={200}>
          <div className="mt-12 text-center">
            <a
              href={`${BASE}/`}
              className="inline-flex items-center gap-2 text-sm text-[#3a5a30] hover:text-[#1a3020] transition-colors border-b border-[#8aac6a]/50 pb-0.5"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Back to Profile
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
