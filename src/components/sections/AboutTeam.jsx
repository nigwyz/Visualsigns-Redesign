import { useState } from "react";
import TeamCard from "../ui/TeamCard";
import { team } from "../../data/data";
const duplicated = [...team, ...team, ...team];

export default function AboutTeam() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="w-full py-24 overflow-hidden">
      {/* Section Header */}
      <div className="text-center mb-16 px-6">
        <span className="text-[#44BFE7] font-semibold text-sm uppercase tracking-widest">
          Our People
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] mt-2">
          The Minds Behind <span className="text-[#44BFE7]">Visual</span>
          <span className="text-[#F28C38]">Signs</span>
        </h2>
        <div className="w-16 h-1 bg-[#44BFE7] rounded-full mx-auto mt-4" />
        <p className="text-[#475569] mt-4 max-w-xl mx-auto text-sm leading-relaxed">
          A passionate team of educators, designers, and tech experts united by
          one mission: making quality education accessible to every Algerian
          learner.
        </p>
      </div>

      {/* Marquee wrapper */}
      <div className="relative w-full">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
        {/* Scrolling track */}
        <div
          className="flex gap-6 w-max px-6"
          style={{
            animation: "marquee 25s linear infinite",
            animationPlayState: paused ? "paused" : "running",
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {duplicated.map((member, i) => (
            <TeamCard key={`${member.name}-${i}`} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
