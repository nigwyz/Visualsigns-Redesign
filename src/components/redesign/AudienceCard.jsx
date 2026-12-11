import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";

const TONES = {
  cyan: {
    icon: "bg-[#25b2e3]",
    ring: "ring-[#25b2e3]",
    chip: "border-[#bfe9f8] bg-[#f5fcff] text-[#0a86b5]",
    chipActive: "ring-[#25b2e3]/60",
  },
  orange: {
    icon: "bg-[#f28c38]",
    ring: "ring-[#f28c38]",
    chip: "border-[#f6d3b3] bg-[#fffaf5] text-[#b4611f]",
    chipActive: "ring-[#f28c38]/60",
  },
  navy: {
    icon: "bg-[#0A1628]",
    ring: "ring-[#0A1628]",
    chip: "border-[#dbe7ef] bg-white text-[#1f2a3a]",
    chipActive: "ring-[#0A1628]/40",
  },
};

function Chip({ chip, label, active, onClick }) {
  const Icon = chip.icon;
  const tone = TONES[chip.tone] || TONES.cyan;
  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClick(chip.id);
      }}
      aria-pressed={active}
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11.5px] font-bold leading-[1.15] transition hover:-translate-y-0.5 ${tone.chip} ${
        active ? `ring-2 ring-offset-1 ${tone.chipActive}` : ""
      }`}
    >
      <Icon size={13} className="shrink-0" />
      <span className="max-w-[112px] text-start">{label}</span>
      <ChevronRight size={12} className="shrink-0 opacity-70" />
    </button>
  );
}

function Info({ audience, copy, activeGoal, onGoal, selected, compact = false }) {
  const Icon = audience.icon;
  const tone = TONES[audience.tone] || TONES.cyan;

  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span
          className={`flex shrink-0 items-center justify-center rounded-full text-white shadow-sm ${tone.icon} ${
            compact ? "h-9 w-9" : "h-11 w-11"
          }`}
        >
          <Icon size={compact ? 18 : 21} />
        </span>
        <h3
          className={`font-extrabold leading-tight text-[#0d0d0d] ${
            compact ? "text-[17px]" : "text-[21px]"
          }`}
        >
          {copy.title}
        </h3>
        {selected ? (
          <span className="ms-auto rounded-full bg-[#0a9fd4] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
            ✓
          </span>
        ) : null}
      </div>
      <p className={`mt-1 text-[#475569] ${compact ? "text-[12.5px]" : "text-[13.5px]"}`}>
        {copy.desc}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {audience.chips.map((chip) => (
          <Chip
            key={chip.id}
            chip={chip}
            label={copy.chips[chip.id]}
            active={activeGoal === chip.id}
            onClick={(goal) => onGoal(audience.id, goal)}
          />
        ))}
      </div>
    </div>
  );
}

export default function AudienceCard({ audience, selected, activeGoal, onSelect, onGoal }) {
  const { t } = useTranslation();
  const copy = t(`journey.audiences.${audience.id}`, { returnObjects: true });
  const tone = TONES[audience.tone] || TONES.cyan;
  const isBuilding = audience.id === "b2b";

  return (
    <>
      {/* Desktop: photo card with an arched sky panel and a floating info sheet */}
      <div
        role="group"
        aria-label={copy.title}
        className={`group relative hidden h-[430px] cursor-pointer md:block ${
          selected ? "z-10" : ""
        }`}
        onClick={() => onSelect(audience.id)}
      >
        <div
          className={`absolute inset-x-1 bottom-[76px] top-[46px] overflow-hidden rounded-[44px] bg-gradient-to-b from-[#dff5ff] via-[#7dd8f4] to-[#22b1e2] shadow-[0_25px_60px_-30px_rgba(10,90,130,0.55)] transition duration-300 group-hover:-translate-y-1 ${
            selected ? `ring-4 ring-offset-2 ${tone.ring}` : ""
          }`}
        >
          <span className="pointer-events-none absolute -start-12 top-4 h-52 w-52 rounded-full border-[7px] border-[#f28c38]/90" />
          <span className="pointer-events-none absolute -end-16 bottom-0 h-48 w-48 rounded-full border-[7px] border-white/40" />
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_15%,rgba(255,255,255,0.75),transparent_55%)]" />
        </div>

        {isBuilding ? (
          <img
            src={audience.photo}
            alt=""
            className="pointer-events-none absolute inset-x-1 bottom-[76px] top-[46px] h-[308px] w-[calc(100%-8px)] rounded-[44px] object-cover"
          />
        ) : (
          <img
            src={audience.photo}
            alt=""
            className="pointer-events-none absolute bottom-[104px] start-1/2 h-[330px] w-auto -translate-x-1/2 object-contain drop-shadow-[0_18px_22px_rgba(10,60,90,0.18)] rtl:translate-x-1/2"
          />
        )}

        <div
          className={`absolute inset-x-2 bottom-0 rounded-[28px] border border-white/80 bg-white/90 p-4 shadow-[0_20px_45px_-24px_rgba(9,60,90,0.55)] backdrop-blur-xl transition ${
            selected ? "border-[#25b2e3]/70" : ""
          }`}
        >
          <Info
            audience={audience}
            copy={copy}
            activeGoal={activeGoal}
            onGoal={onGoal}
            selected={selected}
          />
        </div>
      </div>

      {/* Mobile: horizontal cards, matching the mobile concept */}
      <div
        role="group"
        aria-label={copy.title}
        onClick={() => onSelect(audience.id)}
        className={`rounded-[24px] border p-3 shadow-sm backdrop-blur md:hidden ${
          selected
            ? "border-[#25b2e3] bg-white ring-2 ring-[#25b2e3]/20"
            : "border-[#e4edf4] bg-white/85"
        }`}
      >
        <div className="flex gap-3">
          <div className="relative h-[112px] w-[92px] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#e3f7ff] to-[#38bde9]">
            <img
              src={audience.photo}
              alt=""
              className={`absolute inset-0 h-full w-full ${
                isBuilding ? "object-cover" : "object-contain object-bottom"
              }`}
            />
          </div>
          <div className="min-w-0 flex-1">
            <Info
              audience={audience}
              copy={copy}
              activeGoal={activeGoal}
              onGoal={onGoal}
              selected={selected}
              compact
            />
          </div>
        </div>
      </div>
    </>
  );
}
