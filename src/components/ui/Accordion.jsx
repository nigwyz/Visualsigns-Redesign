import { useState } from "react";
import { HiChevronDown } from "react-icons/hi";

export default function Accordion({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`
        border rounded-2xl overflow-hidden transition-all duration-300
        ${
          open
            ? "border-[#44BFE7]/30 bg-[#44BFE7]/5 shadow-sm"
            : "border-[#E2E8F0] bg-white hover:bg-[#F8FAFC]"
        }
      `}
    >
      {/* Question */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 text-left gap-4"
      >
        <span className="text-[#0A1628] font-semibold text-base leading-relaxed">
          {question}
        </span>

        <HiChevronDown
          className={`
            flex-shrink-0 transition-transform duration-300 text-xl
            ${open ? "rotate-180 text-[#44BFE7]" : "text-[#64748B]"}
          `}
        />
      </button>

      {/* Answer */}
      <div
        className={`
          transition-all duration-300 ease-in-out px-4 sm:px-6
          ${open ? "max-h-40 pb-5 opacity-100" : "max-h-0 pb-0 opacity-0"}
        `}
      >
        <p className="text-[#475569] text-sm leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}
