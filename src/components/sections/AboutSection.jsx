import { Globe, Target, Eye } from "lucide-react";
import WhyCard from "../ui/WhyCard.jsx";
import { WHY_POINTS } from "../../data/data";
import { useFadeIn } from "../hooks/UseFadeIn";

export default function AboutSection() {
  const [heroRef, heroVisible] = useFadeIn(0.05);

  return (
    <section className="relative pt-20 pb-12 px-6 overflow-hidden bg-[#F8FAFC]">
      <div className="hidden md:block float-1 absolute -top-16 -left-16 w-64 h-64 rounded-full opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(68,191,231,0.12),transparent)" }}
      />
      <div className="hidden md:block float-2 absolute top-10 right-0 w-48 h-48 rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(242,140,56,0.1),transparent)" }}
      />

      <div
        ref={heroRef}
        style={{
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? "translateY(0)" : "translateY(24px)",
          transition: "all 0.7s ease",
        }}
        className="max-w-5xl mx-auto"
      >
        {/* WHO WE ARE */}
        <div className="flex justify-center mb-4">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#44BFE7]/10 text-[#44BFE7]">
            <Globe className="w-3.5 h-3.5" /> Who We Are
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-center leading-tight mb-3 text-[#0A1628]">
          Learn Skills That{" "}
          <span className="bg-gradient-to-r from-[#44BFE7] to-[#44BFE7]/60 bg-clip-text text-transparent">
            Actually Matter
          </span>
        </h1>

        <p className="text-center text-[#475569] max-w-xl mx-auto mb-10 text-base">
          VS Academy brings certified, professional learning directly to you —
          online, flexible, and built for real-world results.
        </p>

        {/* Mission + Vision */}
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {[
            {
              icon: Target,
              label: "Our Mission",
              color: "#44BFE7",
              bg: "rgba(68,191,231,0.08)",
              text: "To make high-quality, professional education accessible to every learner — regardless of location or schedule — through live, certified online courses.",
            },
            {
              icon: Eye,
              label: "Our Vision",
              color: "#F28C38",
              bg: "rgba(242,140,56,0.08)",
              text: "To become the leading online academy in the region, recognised for instructor excellence, graduate impact, and the credibility of our certificates.",
            },
          ].map(({ icon: Icon, label, color, bg, text }) => (
            <div
              key={label}
              className="flex gap-5 p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all"
              style={{ borderLeft: `4px solid ${color}` }}
            >
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{ background: bg }}
              >
                <Icon className="w-5 h-5" style={{ color }} />
              </div>

              <div>
                <h3 className="font-bold text-base mb-1" style={{ color }}>
                  {label}
                </h3>
                <p className="text-[#475569] text-sm leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* WHY SECTION */}
        <div className="relative rounded-[2rem] overflow-hidden p-8 bg-white border border-[#E2E8F0] shadow-sm">
          <div className="relative mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#F28C38] mb-2">
              Why VS Academy?
            </p>
            <h2 className="text-2xl md:text-3xl font-black text-[#0A1628]">
              Everything You Need,{" "}
              <span className="text-[#F28C38]">All In One Place</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WHY_POINTS.map((point, i) => (
              <WhyCard key={point.title} point={point} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
