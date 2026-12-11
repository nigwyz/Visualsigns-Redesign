import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import logoAcademy from "../../assets/logo-academy.png";
import { UI_LANGS } from "./pathData";

function flagFor(id) {
  return UI_LANGS.find((item) => item.id === id)?.flag;
}

export default function BrandHeader() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  const current = i18n.language || "en";

  useEffect(() => {
    document.documentElement.lang = current;
    document.documentElement.dir = current === "ar" ? "rtl" : "ltr";
  }, [current]);

  useEffect(() => {
    if (!langOpen) return;
    const close = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) setLangOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [langOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const changeLanguage = (id) => {
    i18n.changeLanguage(id);
    localStorage.setItem("lang", id);
    setLangOpen(false);
    setMenuOpen(false);
  };

  const links = [
    { label: t("journey.nav.training"), href: "#courses" },
    { label: t("journey.nav.team"), href: "#team" },
    { label: t("journey.nav.about"), href: "#about" },
    { label: t("journey.nav.recruitment"), href: "#register" },
  ];

  const scrollToRegister = () => {
    setMenuOpen(false);
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-4 px-5 md:h-[84px] md:px-8">
        <a href="#home" className="flex shrink-0 items-center" aria-label="VisualSigns Academy">
          <img src={logoAcademy} alt="VisualSigns Academy" className="h-10 w-auto md:h-12" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label={t("journey.nav.about")}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[15px] font-medium text-[#1f2a3a] transition hover:text-[#25b2e3] after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:bg-[#25b2e3] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/test"
            className="relative text-[15px] font-semibold text-[#0a9fd4] after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:bg-[#25b2e3]"
          >
            {t("journey.nav.placement")}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <div ref={langRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setLangOpen((open) => !open)}
              aria-expanded={langOpen}
              aria-label={t("journey.nav.language")}
              className="flex h-11 items-center gap-2 rounded-full border border-[#dbe7ef] bg-white px-3 text-sm font-semibold text-[#22303f] shadow-sm transition hover:border-[#bfe6f6]"
            >
              <img src={flagFor(current)} alt="" className="h-4 w-4 rounded-full object-cover" />
              <span className="uppercase">{current}</span>
              <ChevronDown size={15} className={`transition ${langOpen ? "rotate-180" : ""}`} />
            </button>
            {langOpen ? (
              <div className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-[#e4edf4] bg-white p-1.5 shadow-xl">
                {UI_LANGS.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => changeLanguage(lang.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      current === lang.id
                        ? "bg-[#e9f7fd] text-[#0a9fd4]"
                        : "text-[#334155] hover:bg-[#f4f8fb]"
                    }`}
                  >
                    <img src={lang.flag} alt="" className="h-4 w-4 rounded-full object-cover" />
                    {t(`journey.languages.${lang.labelKey}`)}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={scrollToRegister}
            className="hidden h-11 items-center gap-2 rounded-full bg-[#f28c38] px-5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(242,140,56,0.9)] transition hover:bg-[#e07c27] sm:flex"
          >
            {t("journey.nav.join")}
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dbe7ef] bg-white text-[#0A1628] lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-x-0 top-[74px] z-40 origin-top border-b border-[#e4edf4] bg-white px-5 pb-6 pt-3 shadow-xl transition md:top-[84px] lg:hidden ${
          menuOpen ? "scale-y-100 opacity-100" : "pointer-events-none scale-y-95 opacity-0"
        }`}
      >
        <nav className="flex flex-col">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-3.5 text-base font-semibold text-[#1f2a3a] hover:bg-[#f4f8fb]"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/test"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-3 py-3.5 text-base font-semibold text-[#0a9fd4] hover:bg-[#f4f8fb]"
          >
            {t("journey.nav.placement")}
          </Link>
        </nav>

        <div className="mt-4 flex items-center gap-2">
          {UI_LANGS.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => changeLanguage(lang.id)}
              className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold ${
                current === lang.id
                  ? "border-[#25b2e3] bg-[#e9f7fd] text-[#0a9fd4]"
                  : "border-[#e4edf4] text-[#475569]"
              }`}
            >
              <img src={lang.flag} alt="" className="h-4 w-4 rounded-full object-cover" />
              {lang.id.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollToRegister}
          className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#f28c38] text-base font-bold text-white"
        >
          {t("journey.nav.join")}
          <ArrowRight size={18} />
        </button>
      </div>
    </header>
  );
}
