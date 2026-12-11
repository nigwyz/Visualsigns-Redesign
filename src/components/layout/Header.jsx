import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logoAcademy from "../../assets/logo-academy.png";
import { useTranslation } from "react-i18next";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: t("header.home"), href: "#home" },
    { name: t("header.courses"), href: "#courses" },
    { name: t("header.register"), href: "#register" },
    { name: t("header.blog"), href: "#blog" },
    { name: t("header.faq"), href: "#faq" },
  ];

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 md:px-16 h-16">
        <div className="flex items-center cursor-pointer py-1">
          <img
            src={logoAcademy}
            alt="VisualSigns Academy"
            className="h-10 sm:h-12 object-contain"
          />
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-[#475569] font-medium">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative group hover:text-[#44BFE7] transition text-sm xl:text-base whitespace-nowrap"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#44BFE7] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <Link
            to="/test"
            className="relative group text-[#44BFE7] font-semibold hover:text-[#0A1628] transition text-sm xl:text-base whitespace-nowrap"
          >
            {t("header.placement")}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#44BFE7] transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Desktop CTA */}
        <button
          onClick={() =>
            document
              .getElementById("register")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="hidden lg:block bg-[#44BFE7] text-white px-5 py-2 rounded-xl hover:bg-[#3baed4] transition font-semibold text-sm"
        >
          {t("header.join")}
        </button>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl text-[#0A1628] hover:bg-[#F8FAFC] transition"
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-16 bg-black/30 z-40 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile menu */}
      <div
        className={`fixed top-16 left-0 right-0 bg-white border-b border-[#E2E8F0] shadow-lg z-50 lg:hidden transition-all duration-300 ease-in-out ${
          menuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-6 py-4 gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={handleNavClick}
              className="py-3 px-4 text-[#475569] hover:text-[#44BFE7] hover:bg-[#F8FAFC] rounded-xl font-medium transition-all duration-200 text-base"
            >
              {link.name}
            </a>
          ))}

          <Link
            to="/test"
            onClick={handleNavClick}
            className="py-3 px-4 text-[#44BFE7] font-semibold hover:bg-[#F8FAFC] rounded-xl transition-all duration-200 text-base"
          >
            {t("header.placement")}
          </Link>

          <button
            onClick={() => {
              handleNavClick();
              document
                .getElementById("register")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-3 w-full bg-[#44BFE7] text-white py-3 rounded-xl font-semibold text-base hover:bg-[#3baed4] transition"
          >
            {t("header.join")}
          </button>
        </nav>
      </div>
    </header>
  );
}
