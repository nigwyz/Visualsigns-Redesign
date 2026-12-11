import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight, Globe2, Laptop, Users } from "lucide-react";
import heroBg from "../../assets/redesign/hero-bg.webp";
import AudienceCard from "./AudienceCard";
import {
  AUDIENCES,
  STUDY_MODES,
  UI_LANGS,
  readPathFromUrl,
  readStoredPath,
  savePath,
} from "./pathData";

const EMPTY = { audience: "", goal: "", mode: "online", language: "" };

export default function JourneyHero() {
  const { t } = useTranslation();
  const [path, setPath] = useState(() => {
    const stored = readStoredPath();
    const fromUrl = readPathFromUrl();
    const merged = { ...EMPTY, ...stored };
    for (const [key, value] of Object.entries(fromUrl)) {
      if (value) merged[key] = value;
    }
    if (!merged.mode) merged.mode = "online";
    return merged;
  });

  const update = (patch) => {
    setPath((previous) => {
      const next = { ...previous, ...patch };
      savePath(next);
      return next;
    });
  };

  const selectAudience = (audience) => {
    if (path.audience === audience) {
      update({ audience: "", goal: "" });
      return;
    }
    update({ audience, goal: "" });
  };

  const selectGoal = (audience, goal) => {
    if (path.audience === audience && path.goal === goal) {
      update({ goal: "" });
      return;
    }
    update({ audience, goal });
  };

  const summary = useMemo(() => {
    if (!path.audience) return "";
    const audienceCopy = t(`journey.audiences.${path.audience}`, { returnObjects: true });
    const parts = [audienceCopy.title];
    if (path.goal) parts.push(audienceCopy.chips[path.goal]);
    parts.push(t(`journey.format.${path.mode}`));
    if (path.language) {
      const labelKey = UI_LANGS.find((item) => item.id === path.language)?.labelKey;
      if (labelKey) parts.push(t(`journey.languages.${labelKey}`));
    }
    return parts.filter(Boolean).join(" · ");
  }, [path, t]);

  const start = () => {
    savePath(path);
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-[#e9f6fe]">
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-90"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#d8f0ff]/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#f7fbfe]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f7fbfe] to-transparent" />

      <div className="relative mx-auto max-w-[1320px] px-5 pb-8 pt-10 sm:pt-12 md:pb-12 md:pt-14">
        <h1 className="mx-auto max-w-[22rem] text-balance text-center text-[28px] font-extrabold leading-[1.12] tracking-tight text-[#0d0d0d] sm:max-w-4xl sm:text-[38px] md:text-[44px]">
          {t("journey.titleA")}
          <br className="hidden sm:block" />
          <span className="mt-1 block sm:mt-0 sm:inline">
            <span className="text-[#25b2e3]">{t("journey.learning")}</span>{" "}
            <span className="font-bold text-[#1f2a3a]">{t("journey.or")}</span>{" "}
            <span className="text-[#f28c38]">{t("journey.training")}</span>{" "}
            <span>{t("journey.titleB")}</span>
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[13.5px] leading-relaxed text-[#3c4b5c] sm:text-[15px]">
          {t("journey.subtitle")}
        </p>

        <div className="mt-7 grid gap-3 md:grid-cols-3 md:items-end lg:gap-5">
          {AUDIENCES.map((audience) => (
            <AudienceCard
              key={audience.id}
              audience={audience}
              selected={path.audience === audience.id}
              activeGoal={path.audience === audience.id ? path.goal : ""}
              onSelect={selectAudience}
              onGoal={selectGoal}
            />
          ))}
        </div>

        <div
          id="path"
          className="mx-auto mt-7 max-w-[980px] rounded-[26px] border border-white/80 bg-white/85 p-4 shadow-[0_24px_60px_-35px_rgba(9,60,90,0.5)] backdrop-blur-xl md:mt-8 md:p-5"
        >
          <div className="grid gap-4 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-6">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#6b7a8c]">
                <Users size={13} /> {t("journey.format.title")}
              </p>
              <div className="inline-flex rounded-full border border-[#dbe7ef] bg-white p-1">
                {STUDY_MODES.map((mode) => {
                  const Icon = mode === "online" ? Laptop : Users;
                  const active = path.mode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => update({ mode })}
                      aria-pressed={active}
                      className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-bold transition ${
                        active
                          ? "bg-[#25b2e3] text-white shadow-sm"
                          : "text-[#475569] hover:text-[#0a86b5]"
                      }`}
                    >
                      <Icon size={14} />
                      {t(`journey.format.${mode}`)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#6b7a8c]">
                <Globe2 size={13} /> {t("journey.languages.title")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {UI_LANGS.map((lang) => {
                  const active = path.language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => update({ language: active ? "" : lang.id })}
                      aria-pressed={active}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-[12.5px] font-bold transition ${
                        active
                          ? "border-[#25b2e3] bg-[#e9f7fd] text-[#0a86b5]"
                          : "border-[#dbe7ef] bg-white text-[#475569] hover:border-[#bfe6f6]"
                      }`}
                    >
                      <img src={lang.flag} alt="" className="h-3.5 w-3.5 rounded-full object-cover" />
                      {t(`journey.languages.${lang.labelKey}`)}
                    </button>
                  );
                })}
                <a
                  href="#register"
                  className="flex items-center rounded-full border border-dashed border-[#dbe7ef] px-3 py-2 text-[12.5px] font-bold text-[#6b7a8c] hover:border-[#bfe6f6] hover:text-[#0a86b5]"
                >
                  {t("journey.languages.more")}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={start}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#f28c38] px-6 text-[15px] font-extrabold text-white shadow-[0_12px_24px_-12px_rgba(242,140,56,0.9)] transition hover:bg-[#e07c27] md:h-[46px]"
            >
              {t("journey.continue")}
              <ArrowRight size={17} />
            </button>
          </div>

          <p className="mt-3 min-h-[18px] text-center text-[12px] font-medium text-[#64748b] md:text-start">
            {summary || "\u00a0"}
          </p>
        </div>
      </div>
    </section>
  );
}
