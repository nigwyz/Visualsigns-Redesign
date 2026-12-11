import { useState, useEffect } from "react";
import { useFadeIn } from "../hooks/UseFadeIn";
import CourseCard from "../ui/CourseCard.jsx";
import "../styles/courses.css";

import { ArrowRight, BookOpen } from "lucide-react";

import { COURSES, STEPS, ICON_MAP } from "../../data/data";
import { API_URL, PREVIEW } from "../../lib/api";
import { useTranslation } from "react-i18next";

// ─── Main ─────────────────────────────────────────────────────────────────
export default function Courses() {
  const [stepsRef, stepsVisible] = useFadeIn(0.1);
  const { t } = useTranslation();
  const [courses, setCourses] = useState(COURSES);

  useEffect(() => {
    if (PREVIEW) return;
    let cancelled = false;
    fetch(`${API_URL}/courses`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !data?.success) return;
        setCourses(
          data.data.map((c) => ({
            ...c,
            icon: ICON_MAP[c.icon] || BookOpen,
          }))
        );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="antialiased text-[#0A1628] overflow-x-hidden"
      style={{ fontFamily: "'Outfit', 'Segoe UI', sans-serif" }}
    >
      {/* COURSES SECTION */}
      <section className="py-12 sm:py-16 px-5 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-3">
            <span className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#44BFE7]/10 text-[#44BFE7]">
              {t("courses.badge")}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center mb-2 text-[#0A1628] tracking-tight">
            {t("courses.title1")}{" "}
            <span className="text-[#44BFE7]">{t("courses.title2")}</span>
          </h2>

          <p className="text-center text-[#64748B] mb-8 text-sm max-w-md mx-auto">
            {t("courses.subtitle")}
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((course, i) => (
              <CourseCard key={course._id || course.id} course={course} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-12 sm:py-16 px-5 sm:px-6 bg-[#F28C38]">
        <div
          ref={stepsRef}
          style={{
            opacity: stepsVisible ? 1 : 0,
            transform: stepsVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.7s ease",
          }}
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <div className="flex justify-center mb-3">
            <span className="text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full bg-[#44BFE7] text-white shadow-lg shadow-[#44BFE7]/30">
              {t("courses.process")}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center text-white mb-8 sm:mb-12 tracking-tight">
            {t("courses.how1")}{" "}
            <span className="text-[#0A1628]">{t("courses.how2")}</span>
          </h2>

          {/* Steps */}
          <div className="relative">
            {/* Desktop horizontal timeline */}
            <div className="hidden md:grid md:grid-cols-3 gap-6 mb-12 relative">
              <div
                className="hidden md:block absolute top-10 left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)] h-[3px] rounded-full bg-[#0A1628]"
              />

              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const colors = [
                  { bg: "#44BFE7", num: "white", numBg: "#0A1628", numText: "white" },
                  { bg: "#0A1628", num: "white", numBg: "#44BFE7", numText: "white" },
                  { bg: "white", num: "#0A1628", numBg: "#0A1628", numText: "white" },
                ];
                const c = colors[i];

                return (
                  <div
                    key={step.num}
                    className="group flex flex-col items-center text-center"
                    style={{
                      opacity: stepsVisible ? 1 : 0,
                      transform: stepsVisible
                        ? "translateY(0)"
                        : "translateY(20px)",
                      transition: `all 0.6s ease ${0.15 + i * 0.15}s`,
                    }}
                  >
                    <div className="relative mb-5">
                      <div
                        className="w-[88px] h-[88px] rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{
                          background: c.bg,
                          boxShadow: `0 6px 24px ${c.bg === "white" ? "rgba(0,0,0,0.15)" : c.bg + "55"}`,
                        }}
                      >
                        <Icon className="w-9 h-9" style={{ color: c.num }} />
                      </div>

                      <span
                        className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-[3px] border-[#F28C38]"
                        style={{
                          background: c.numBg,
                          color: c.numText,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                        }}
                      >
                        {i + 1}
                      </span>
                    </div>

                    <h3 className="text-white font-extrabold text-lg mb-1.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.15)]">
                      {t(`courses.steps.${i}.title`)}
                    </h3>

                    <p className="text-white font-medium text-sm leading-relaxed max-w-[180px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                      {t(`courses.steps.${i}.desc`)}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Mobile vertical timeline */}
            <div className="md:hidden flex flex-col gap-0 relative pl-16 sm:pl-20 mb-10">
              {/* Vertical line */}
              <div
                className="absolute left-[2.25rem] sm:left-[2.75rem] top-0 bottom-0 w-[3px] rounded-full bg-[#0A1628]"
              />

              {STEPS.map((step, i) => {
                const Icon = step.icon;
                const colors = [
                  { bg: "#44BFE7", num: "white", numBg: "#0A1628", numText: "white" },
                  { bg: "#0A1628", num: "white", numBg: "#44BFE7", numText: "white" },
                  { bg: "white", num: "#0A1628", numBg: "#0A1628", numText: "white" },
                ];
                const c = colors[i];

                return (
                  <div
                    key={step.num}
                    className="relative flex items-start gap-4 pb-8 last:pb-0"
                    style={{
                      opacity: stepsVisible ? 1 : 0,
                      transform: stepsVisible
                        ? "translateY(0)"
                        : "translateY(20px)",
                      transition: `all 0.6s ease ${0.15 + i * 0.15}s`,
                    }}
                  >
                    {/* Circle on line */}
                    <div className="absolute -left-16 sm:-left-20 top-0">
                      <div className="relative">
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center"
                          style={{
                            background: c.bg,
                            boxShadow: `0 4px 16px ${c.bg === "white" ? "rgba(0,0,0,0.15)" : c.bg + "55"}`,
                          }}
                        >
                          <Icon className="w-6 h-6" style={{ color: c.num }} />
                        </div>

                        <span
                          className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border-2 border-[#F28C38]"
                          style={{
                            background: c.numBg,
                            color: c.numText,
                            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                          }}
                        >
                          {i + 1}
                        </span>
                      </div>
                    </div>

                    <div className="text-left pt-1">
                      <h3 className="text-white font-extrabold text-base mb-1 drop-shadow-[0_1px_3px_rgba(0,0,0,0.15)]">
                        {t(`courses.steps.${i}.title`)}
                      </h3>
                      <p className="text-white/90 font-medium text-sm leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                        {t(`courses.steps.${i}.desc`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-center">
            <button
              onClick={() =>
                document
                  .getElementById("register")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group flex items-center gap-2 text-white font-bold px-8 py-4 rounded-2xl text-base transition-all duration-300 hover:scale-105"
              style={{
                background: "#0A1628",
                boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              }}
            >
              {t("courses.cta")}
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
