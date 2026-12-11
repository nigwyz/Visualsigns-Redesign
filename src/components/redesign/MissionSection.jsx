import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";

export default function MissionSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="pointer-events-none absolute -start-24 top-10 h-64 w-64 rounded-full bg-[#25b2e3]/10 blur-3xl" />
      <div className="pointer-events-none absolute -end-24 bottom-0 h-72 w-72 rounded-full bg-[#f28c38]/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1120px] gap-8 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e9f7fd] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#0a86b5]">
            <Sparkles size={13} />
            {t("journey.mission.kicker")}
          </span>
          <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[#0d0d0d] md:text-5xl">
            {t("journey.mission.title")}
          </h2>
        </div>
        <p className="max-w-[62ch] text-[16px] leading-[1.75] text-[#475569] md:text-[18px]">
          {t("journey.mission.body")}
        </p>
      </div>
    </section>
  );
}
