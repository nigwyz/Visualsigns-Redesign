import {
  FaArrowRight,
  FaWhatsapp,
  FaGraduationCap,
  FaAward,
} from "react-icons/fa";

import { useTranslation } from "react-i18next";

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section className="w-full relative overflow-hidden py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-16">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0A1628_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="absolute left-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#44BFE7]/20 to-transparent" />
      <div className="absolute right-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#F28C38]/20 to-transparent" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-[#44BFE7]/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Badge */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-px w-12 bg-[#44BFE7]/30" />
          <span className="text-[#44BFE7] font-semibold text-sm uppercase tracking-widest">
            {t("cta.badge")}
          </span>
          <div className="h-px w-12 bg-[#44BFE7]/30" />
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[#0A1628] leading-tight text-center mb-6">
          {t("cta.title1")} <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#44BFE7] to-[#F28C38]">
            {t("cta.title2")}
          </span>
        </h2>

        {/* Text */}
        <p className="text-[#475569] text-base md:text-lg leading-relaxed text-center max-w-2xl mx-auto mb-10">
          {t("cta.description")}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          {/* Primary CTA */}
          <button
            onClick={() =>
              document
                .getElementById("register")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 bg-[#44BFE7] hover:bg-[#3baed4] transition-all duration-300 text-white font-bold px-8 py-4 rounded-xl shadow-[#44BFE7]/30 text-base group"
          >
            {t("cta.enroll")}
            <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          {/* Secondary CTA */}
          <a
            href="https://wa.me/213774805709"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-[#E2E8F0] hover:border-[#44BFE7]/30 bg-white hover:bg-[#F8FAFC] transition-all duration-300 text-[#475569] font-semibold px-8 py-4 rounded-xl text-base"
          >
            <FaWhatsapp className="text-[#44BFE7] text-xl" />
            {t("cta.whatsapp")}
          </a>
        </div>
      </div>

      {/* Decorative icons */}
      <div className="absolute left-20 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block">
        <FaGraduationCap className="text-[#E2E8F0] text-[180px]" />
      </div>

      <div className="absolute right-20 top-1/2 -translate-y-1/2 pointer-events-none hidden md:block">
        <FaAward className="text-[#E2E8F0] text-[180px]" />
      </div>
    </section>
  );
}
