import { FaArrowRight } from "react-icons/fa";
import { ShieldCheck, BadgeCheck, Users, GraduationCap } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import engFlag from "../../assets/eng-flag.png";
import frFlag from "../../assets/fr-flag.png";
import dzFlag from "../../assets/dz-flag.png";

import codeIcon from "../../assets/coding-icon.png";
import aiIcon from "../../assets/ia-icon.png";
import teacher from "../../assets/teacher.png";

const language = [
  { label: "English", code: "en" },
  { label: "Français", code: "fr" },
  { label: "العربية", code: "ar" },
];

const badges = [
  {
    icon: ShieldCheck,
    key: "practicalCourses",
    descKey: null,
  },
  {
    icon: Users,
    key: "support",
    descKey: null,
  },
  {
    icon: BadgeCheck,
    key: "certificate",
    descKey: null,
  },
  {
    icon: GraduationCap,
    key: "programs",
    descKey: null,
  },
];

export default function Hero() {
  const { t, i18n } = useTranslation();
  useEffect(() => {
    const lang = i18n.language;

    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [i18n.language]);
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };
  return (
    <section className="w-full min-h-[auto] md:min-h-screen text-[#0A1628] relative overflow-hidden flex flex-col">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0A1628_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#44BFE7]/10 rounded-full blur-3xl" />

      <div className="flex flex-1 items-center">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 py-10 md:py-0 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative z-10 w-full">
          {/* LEFT */}
          <div
            className={`flex-1 max-w-lg space-y-5 md:space-y-6 ${
              i18n.language === "ar"
                ? "text-center md:text-right"
                : "text-center md:text-left"
            }`}
          >
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-[#0A1628] ${
                i18n.language === "ar" ? "md:text-right" : ""
              }`}
            >
              {t("hero.titleLine1")} <br />
              <span className="whitespace-normal md:whitespace-nowrap">
                {t("hero.titleLine2a")}{" "}
                <span className="text-[#44BFE7]">{t("hero.titleLine2b")}</span>{" "}
                <span className="text-[#0A1628]">{t("hero.titleLine2c")}</span>{" "}
                <span className="text-[#F28C38]">{t("hero.titleLine2d")}</span>
              </span>
            </h1>

            <p
              className={`text-[#475569] text-lg md:text-xl leading-relaxed mt-4 ${
                i18n.language === "ar" ? "md:text-right" : ""
              }`}
            >
              {t("hero.subtitle1")}
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              {t("hero.subtitle2")}
            </p>

            <p
              className={`text-[#64748B] text-sm mt-3 ${
                i18n.language === "ar" ? "md:text-right" : ""
              }`}
            >
              {t("hero.chooseLang")}
            </p>

            {/* LANGUAGE SWITCH */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 justify-center md:justify-start">
              {language.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`
                    flex items-center gap-2
                    px-3 sm:px-4 py-2 rounded-full
                    border text-sm font-medium
                    transition-all duration-300
                    ${
                      i18n.language === lang.code
                        ? "bg-[#44BFE7] text-white border-[#44BFE7] shadow-lg shadow-[#44BFE7]/20"
                        : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#44BFE7]/30 hover:text-[#44BFE7]"
                    }
                `}
                >
                  {lang.code === "en" && (
                    <img
                      src={engFlag}
                      className="w-4 h-4 rounded-full object-cover"
                    />
                  )}
                  {lang.code === "fr" && (
                    <img
                      src={frFlag}
                      className="w-4 h-4 rounded-full object-cover"
                    />
                  )}
                  {lang.code === "ar" && (
                    <img
                      src={dzFlag}
                      className="w-4 h-4 rounded-full object-cover"
                    />
                  )}

                  {lang.label}
                </button>
              ))}
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <button
                onClick={() =>
                  document
                    .getElementById("register")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center justify-center gap-2 bg-[#44BFE7] hover:bg-[#3baed4] transition-all duration-300 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-white shadow-lg shadow-[#44BFE7]/30 text-sm sm:text-base"
              >
                {t("hero.startLearning")} <FaArrowRight className="text-sm" />
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("courses")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center justify-center border border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#44BFE7]/30 transition-all duration-300 px-6 sm:px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base"
              >
                {t("hero.viewCourses")}
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative w-full md:w-auto flex justify-center">
            <img
              src={teacher}
              alt="Teacher"
              className="w-[280px] sm:w-[360px] md:w-[420px] lg:w-[500px] xl:w-[650px] rounded-2xl"
            />

            <div className="absolute -top-4 sm:-top-6 left-4 sm:left-10 animate-float">
              <img src={engFlag} className="w-14 h-14 sm:w-20 sm:h-20 object-contain" />
            </div>

            <div className="absolute top-6 sm:top-10 -right-4 sm:-right-8 animate-float">
              <img src={frFlag} className="w-14 h-14 sm:w-20 sm:h-20 object-contain" />
            </div>

            <div className="absolute bottom-14 sm:bottom-20 -left-6 sm:-left-12 animate-float">
              <img src={codeIcon} className="w-14 h-14 sm:w-20 sm:h-20 object-contain" />
            </div>

            <div className="absolute bottom-0 right-6 sm:right-10 animate-float">
              <img src={aiIcon} className="w-14 h-14 sm:w-20 sm:h-20 object-contain" />
            </div>
          </div>
        </div>
      </div>

      {/* BADGES SECTION */}
      <div className="w-full bg-[#F28C38] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 [perspective:800px]">
          {badges.map((badge) => {
            const Icon = badge.icon;

            return (
              <div
                key={badge.key}
                className="group relative rounded-2xl [transform-style:preserve-3d] transition-all duration-500 hover:-translate-y-2 hover:rotate-x-2"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.35) 100%)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(255,255,255,0.5)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
                }}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 50%)",
                  }}
                />

                <div className="relative flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 sm:py-5 rounded-2xl transition-all duration-500 group-hover:translate-z-2">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-white/50 text-[#44BFE7] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] flex-shrink-0">
                    <Icon size={20} />
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[#0A1628] font-bold text-xs sm:text-sm leading-snug">
                      {t(`badges.${badge.key}`)}
                    </span>

                    {badge.descKey && (
                      <span className="text-[#475569] text-xs mt-0.5">
                        {t(`badges.${badge.descKey}`)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
