import { useState } from "react";
import { createPortal } from "react-dom";
import { useFadeIn } from "../hooks/UseFadeIn";
import { CheckCircle2, Clock, Lock } from "lucide-react";
import { useTranslation } from "react-i18next";

import { COURSE_IMAGES } from "../../data/data";
import { resolveAsset } from "../../lib/api";

export default function CourseCard({ course, index }) {
  const { t } = useTranslation();

  const [mode, setMode] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [ref, visible] = useFadeIn();

  const [infoModal, setInfoModal] = useState(null);

  const Icon = course.icon;
  const isAvailable = course.status === "available";
  const isSoon = course.status === "soon";
  const isLocked = course.status === "locked";

  const img = resolveAsset(course.image || COURSE_IMAGES[course.id]);

  const modeInfo = {
    vip: {
      title: t("courseModes.vipTitle"),
      desc: t("courseModes.vipDesc"),
    },
    group: {
      title: t("courseModes.groupTitle"),
      desc: t("courseModes.groupDesc"),
    },
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.55s ease ${index * 0.1}s, transform 0.55s ease ${index * 0.1}s`,
        borderTop: `4px solid ${
          isLocked ? "rgba(68,191,231,0.2)" : isSoon ? "#F28C38" : "#44BFE7"
        }`,
      }}
      className="relative flex flex-col rounded-3xl bg-white shadow-sm border border-[#E2E8F0] overflow-hidden"
    >
      {/* IMAGE */}
      {img && !isLocked && (
        <div className="relative h-36 overflow-hidden w-full">
          <img
            src={img}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-700"
            style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
          />

          <div
            className="absolute inset-0"
            style={{
              background: isAvailable
                ? "linear-gradient(to bottom, rgba(68,191,231,0.15), rgba(10,22,40,0.55))"
                : "linear-gradient(to bottom, rgba(242,140,56,0.15), rgba(10,22,40,0.55))",
            }}
          />

          {/* STATUS */}
          <div className="absolute top-3 right-3">
            {isAvailable && (
              <span className="flex items-center gap-1 text-xs font-bold text-white bg-[#44BFE7] px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                {t("course.available")}
              </span>
            )}

            {isSoon && (
              <span className="flex items-center gap-1 text-xs font-bold text-white bg-[#F28C38] px-2.5 py-1 rounded-full">
                <Clock className="w-3 h-3" />
                {t("course.soon")}
              </span>
            )}
          </div>

          {/* ICON */}
          <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-white/90 flex items-center justify-center">
            <Icon
              className="w-5 h-5"
              style={{ color: isSoon ? "#F28C38" : "#44BFE7" }}
            />
          </div>
        </div>
      )}

      {/* LOCKED */}
      {isLocked && (
        <>
          <div className="h-36 bg-gradient-to-br from-[#F8FAFC] to-[#E2E8F0]" />

          <div className="absolute inset-0 z-10 backdrop-blur-[3px] bg-white/60 flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-[#F8FAFC] flex items-center justify-center mb-2">
              <Lock className="w-7 h-7 text-[#94A3B8]" />
            </div>

            <span className="text-sm font-bold text-[#64748B]">
              {t("course.comingSoon")}
            </span>
          </div>
        </>
      )}

      {/* CONTENT */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-[#0A1628] font-bold text-base leading-snug">
          {course.title}
        </h3>

        <p className="text-[#475569] text-sm leading-relaxed">
          {course.description}
        </p>

        {course.price && (
          <span className="inline-block self-start text-xs font-bold text-white bg-[#22C55E] px-3 py-1 rounded-full">
            {course.price}
          </span>
        )}

        {/* MODE BUTTONS */}
        {isAvailable && (
          <div className="flex gap-2 mt-auto pt-1">
            <button
              onClick={() => {
                setMode(mode === "vip" ? null : "vip");
                setInfoModal("vip");
              }}
              className="flex-1 text-sm font-bold py-2 rounded-xl border-2"
              style={{
                background: mode === "vip" ? "#F28C38" : "transparent",
                borderColor: "#F28C38",
                color: mode === "vip" ? "#fff" : "#F28C38",
              }}
            >
              VIP
            </button>

            <button
              onClick={() => {
                setMode(mode === "group" ? null : "group");
                setInfoModal("group");
              }}
              className="flex-1 text-sm font-bold py-2 rounded-xl border-2"
              style={{
                background: mode === "group" ? "#44BFE7" : "transparent",
                borderColor: "#44BFE7",
                color: mode === "group" ? "#fff" : "#44BFE7",
              }}
            >
              {t("course.group")}
            </button>
          </div>
        )}

        {/* MODAL */}
        {infoModal &&
          createPortal(
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
              <div className="bg-white w-full max-w-md rounded-2xl p-5 sm:p-6 shadow-xl relative">
                <h2 className="text-lg font-bold text-[#0A1628]">
                  {modeInfo[infoModal]?.title}
                </h2>

                <p className="text-[#475569] text-sm mt-3 leading-relaxed">
                  {modeInfo[infoModal]?.desc}
                </p>

                <button
                  onClick={() => {
                    setInfoModal(null);
                    document
                      .getElementById("register")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-5 w-full py-2 rounded-xl bg-[#44BFE7] text-white font-semibold"
                >
                  Register now
                </button>
              </div>
            </div>,
            document.body
          )}

        {/* CTA */}
        {isAvailable && (
          <div className="mt-1">
            {mode === null ? (
              <p className="text-center text-xs text-[#94A3B8] italic">
                {t("course.selectMode")}
              </p>
            ) : (
              <button
                onClick={() =>
                  document
                    .getElementById("register")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="w-full py-2.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2"
                style={{
                  background: mode === "vip" ? "#F28C38" : "#44BFE7",
                }}
              >
                {t("course.registerNow")}
              </button>
            )}
          </div>
        )}

        {/* SOON */}
        {isSoon && (
          <button
            disabled
            className="w-full mt-auto py-2.5 rounded-xl text-sm text-[#F28C38]"
          >
            {t("course.opensSoon")}
          </button>
        )}
      </div>

      {/* HOVER LINE */}
      <div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#44BFE7] to-[#F28C38]"
        style={{ width: hovered && !isLocked ? "100%" : "0%" }}
      />
    </div>
  );
}
