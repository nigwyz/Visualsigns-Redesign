import { useFadeIn } from "../hooks/UseFadeIn";

export default function WhyCard({ point, index }) {
  const [ref, visible] = useFadeIn(0.2);
  const Icon = point.icon;
  const isBlue = point.color === "blue";

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : "translateY(20px) scale(0.97)",
        transition: `all 0.5s cubic-bezier(0.34,1.56,0.64,1) ${index * 0.12}s`,
      }}
      className="
        group relative flex flex-col gap-3 p-6 rounded-3xl
        bg-white border border-[#44BFE7]/10
        shadow-sm hover:shadow-lg
        transition-shadow duration-300 overflow-hidden cursor-default
      "
    >
      {/* Glow background */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"
        style={{
          background: isBlue
            ? "radial-gradient(ellipse at 0% 0%, rgba(68,191,231,0.08) 0%, transparent 70%)"
            : "radial-gradient(ellipse at 100% 0%, rgba(242,140,56,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Icon */}
      <div
        className="
          w-12 h-12 rounded-2xl flex items-center justify-center
          transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3
        "
        style={{
          background: isBlue
            ? "linear-gradient(135deg, rgba(68,191,231,0.15), rgba(68,191,231,0.05))"
            : "linear-gradient(135deg, rgba(242,140,56,0.15), rgba(242,140,56,0.05))",
        }}
      >
        <Icon
          className="w-6 h-6"
          style={{ color: isBlue ? "#44BFE7" : "#F28C38" }}
        />
      </div>

      {/* Text (NOW TRANSLATED VIA DATA) */}
      <div>
        <p className="font-bold text-[#0A1628] text-base leading-tight mb-0.5">
          {point.title}
        </p>
        <p className="text-[#475569] text-sm">{point.sub}</p>
      </div>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-[3px] rounded-b-full transition-all duration-500 group-hover:w-full"
        style={{
          width: "0%",
          background: isBlue
            ? "linear-gradient(90deg,#44BFE7,#7dd3fc)"
            : "linear-gradient(90deg,#F28C38,#fb923c)",
        }}
      />
    </div>
  );
}
