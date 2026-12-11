import { useState } from "react";
import { Star } from "lucide-react";
import { feedbacks } from "../../data/data";
import { useTranslation } from "react-i18next";

const duplicated = [...feedbacks, ...feedbacks, ...feedbacks];

function FeedbackCard({ feedback }) {
  if (feedback.isPlaceholder) {
    return (
      <div className="w-[340px] shrink-0 bg-white border-2 border-dashed border-[#44BFE7]/20 rounded-3xl p-6 flex items-center justify-center min-h-[220px]">
        <p className="text-[#64748B] text-sm text-center italic leading-relaxed">
          {feedback.message}
        </p>
      </div>
    );
  }

  return (
    <div className="w-[340px] shrink-0 bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} className="fill-[#F28C38] text-[#F28C38]" />
        ))}
      </div>

      {/* Feedback */}
      <p className="text-[#475569] text-sm leading-relaxed mb-6">
        “{feedback.message}”
      </p>

      {/* User */}
      <div className="flex items-center gap-4">
        <img
          src={feedback.image}
          alt={feedback.name}
          className="w-12 h-12 rounded-full object-cover border border-[#E2E8F0]"
        />

        <div>
          <h4 className="font-semibold text-[#0A1628]">{feedback.name}</h4>
          <p className="text-sm text-[#64748B]">{feedback.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function FeedbackSection() {
  const [paused, setPaused] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <style>
        {`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-33.333%); }
          }
        `}
      </style>

      <section className="w-full bg-[#F8FAFC] py-24 overflow-hidden">
        {/* Header */}
        <div className="text-center mb-16 px-6">
          <span className="text-[#44BFE7] font-semibold text-sm uppercase tracking-widest">
            {t("feedback.badge")}
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A1628] mt-2">
            {t("feedback.title1")}{" "}
            <span className="text-[#44BFE7]">{t("feedback.title2")}</span>
            <span className="text-[#F28C38]">{t("feedback.title3")}</span>
          </h2>

          <div className="w-16 h-1 bg-[#44BFE7] rounded-full mx-auto mt-4" />

          <p className="text-[#475569] mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
            {t("feedback.description")}
          </p>
        </div>

        {/* Marquee */}
        <div className="relative w-full">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none" />

          <div
            className="flex gap-6 w-max px-6"
            style={{
              animation: "marquee 28s linear infinite",
              animationPlayState: paused ? "paused" : "running",
            }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {duplicated.map((feedback, index) => (
              <FeedbackCard
                key={`${feedback.name}-${index}`}
                feedback={feedback}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
