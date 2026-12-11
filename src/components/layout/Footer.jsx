import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import logoAcademy from "../../assets/logo-academy-white.png";
import engFlag from "../../assets/eng-flag.png";
import frFlag from "../../assets/fr-flag.png";
import dzFlag from "../../assets/dz-flag.png";
import {
  footerQuickLinks,
  footerCourses,
  footerSocials,
} from "../../data/data";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/TpkKpxcDZWKw5GUy6";
const socialIconMap = {
  instagram: <FaInstagram size={18} />,
  facebook: <FaFacebook size={18} />,
  linkedin: <FaLinkedin size={18} />,
  whatsapp: <FaWhatsapp size={18} />,
  youtube: <FaYoutube size={18} />,
};

const contactIconMap = {
  email: <MdEmail size={18} />,
  phone: <MdPhone size={18} />,
  location: <MdLocationOn size={18} />,
};

const languages = [
  { label: "English", code: "en" },
  { label: "Français", code: "fr" },
  { label: "العربية", code: "ar" },
];

const flagMap = {
  en: engFlag,
  fr: frFlag,
  ar: dzFlag,
};

export default function Footer() {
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
    <footer className="w-full bg-[#000000] text-gray-400">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
        {/* Col 1 — Brand */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center cursor-pointer">
            <img
              src={logoAcademy}
              alt="VisualSigns Academy"
              className="h-20 sm:h-24 md:h-28 object-contain"
            />
          </div>

          <p className="text-sm leading-relaxed text-white/60">
            {t("footer.description")}
          </p>

          <div className="flex gap-3 mt-2">
            {footerSocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#F28C38] transition-all duration-300 ${s.hover}`}
              >
                {socialIconMap[s.icon]}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-[#F28C38] font-bold text-sm uppercase tracking-widest mb-2">
            {t("footer.quickLinks")}
          </h4>

          {footerQuickLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#44BFE7] transition-all duration-300 group"
            >
              <FaArrowRight className="text-xs opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-[#F28C38] font-bold text-sm uppercase tracking-widest mb-2">
            {t("footer.courses")}
          </h4>

          {footerCourses.map((course) => (
            <a
              key={course.name}
              href={course.href}
              className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#44BFE7] transition-all duration-300 group"
            >
              <FaArrowRight className="text-xs opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />

              {course.name}

              {course.badge && (
                <span className="text-[10px] bg-[#F28C38]/20 text-[#F28C38] border border-[#F28C38]/30 px-2 py-0.5 rounded-full font-semibold">
                  {course.badge}
                </span>
              )}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-[#F28C38] font-bold text-sm uppercase tracking-widest mb-2">
            {t("footer.contact")}
          </h4>

          {[
            { type: "email", text: t("footerContact.email"), href: `mailto:${t("footerContact.email")}` },
            { type: "phone", text: t("footerContact.phone"), href: `tel:${t("footerContact.phone").replace(/\s/g, "")}` },
            { type: "location", text: t("footerContact.location"), href: "#" },
          ].map((item) => (
            <a
              key={item.type}
              href={item.href}
              className="flex items-start gap-3 text-sm text-gray-500 hover:text-[#44BFE7] transition-all duration-300"
            >
              <span className="text-[#44BFE7] mt-0.5 flex-shrink-0">
                {contactIconMap[item.type]}
              </span>

              <span dir={item.type === "location" ? "auto" : "ltr"}>
                {item.text}
              </span>
            </a>
          ))}

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open VisualSigns Academy location in Google Maps"
            className="group relative rounded-xl overflow-hidden h-[120px] w-full mt-2 block"
            style={{ background: "#0A1628" }}
          >
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="roads" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="20" x2="40" y2="20" stroke="#44BFE7" strokeWidth="0.5" opacity="0.4" />
                    <line x1="20" y1="0" x2="20" y2="40" stroke="#44BFE7" strokeWidth="0.5" opacity="0.4" />
                    <line x1="0" y1="0" x2="40" y2="40" stroke="#44BFE7" strokeWidth="0.3" opacity="0.2" />
                    <line x1="40" y1="0" x2="0" y2="40" stroke="#44BFE7" strokeWidth="0.3" opacity="0.2" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#roads)" />
              </svg>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-1">
                <svg width="24" height="30" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 18 12 18s12-9 12-18c0-6.6-5.4-12-12-12zm0 16c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z" fill="#F28C38"/>
                </svg>
                <span className="text-[10px] font-bold text-[#44BFE7] tracking-wider uppercase">Boumerdès, Algeria</span>
              </div>
            </div>

            <div className="absolute inset-0 bg-[#0A1628]/70 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
              <span className="text-white text-sm font-semibold flex items-center gap-2">
                📍 Get Directions →
              </span>
            </div>
          </a>
        </div>
      </div>

      <div className="border-t border-white/10" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-all duration-300 ${
                i18n.language === lang.code
                  ? "bg-[#44BFE7] text-[#000000] border-[#44BFE7] font-semibold"
                  : "text-gray-500 border-transparent hover:text-gray-300 hover:border-white/10"
              }`}
            >
              <img
                src={flagMap[lang.code]}
                alt={lang.label}
                className="w-3.5 h-3.5 rounded-full object-cover"
              />
              {lang.code === "ar" ? "العربية" : lang.label}
            </button>
          ))}
        </div>

        <span>
          © 2026{" "}
          <span className="text-gray-400 font-semibold">VisualSigns</span>.{" "}
          {t("footer.rights")}
        </span>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <a
            href="#"
            className="hover:text-[#44BFE7] transition-colors duration-300"
          >
            {t("footer.privacy")}
          </a>

          <a
            href="#"
            className="hover:text-[#44BFE7] transition-colors duration-300"
          >
            {t("footer.terms")}
          </a>

          <a
            href="#"
            className="hover:text-[#F28C38] transition-colors duration-300"
          >
            {t("footer.contact")}
          </a>
        </div>
      </div>
    </footer>
  );
}
