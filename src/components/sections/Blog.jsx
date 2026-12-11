import { useState } from "react";
import { FaInstagram, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { HiLockClosed } from "react-icons/hi";
import { blogCategories, blogPosts } from "../../data/data";
import { useTranslation } from "react-i18next";

const skeletonCards = [
  { category: "Tech & CS", color: "bg-[#F28C38]" },
  { category: "Academy News", color: "bg-[#44BFE7]" },
];

export default function Blog() {
  const [activeTab, setActiveTab] = useState("all");

  const { t } = useTranslation();

  const filteredPosts =
    activeTab === "all"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeTab);

  return (
    <section className="w-full py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-[#44BFE7] font-semibold text-sm uppercase tracking-widest">
            {t("blog.section")}
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0A1628] mt-2">
            {t("blog.title")}{" "}
            <span className="text-[#44BFE7]">{t("blog.titleAccent")}</span>
          </h2>

          <div className="w-16 h-1 bg-[#44BFE7] rounded-full mx-auto mt-4" />

          <p className="text-[#475569] mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            {t("blog.description")}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {blogCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 border
                ${
                  activeTab === cat.id
                    ? "bg-[#44BFE7] text-white shadow-[#44BFE7]/20"
                    : "bg-white text-[#475569] border-[#E2E8F0] hover:text-[#44BFE7] hover:border-[#44BFE7]/30"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group bg-white"
            >
              {/* Image */}
              <div className="w-full h-48 bg-[#F8FAFC] relative overflow-hidden">
                {post.image ? (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-[#94A3B8] font-bold text-lg">
                      VisualSigns
                    </span>
                  </div>
                )}

                <span className="absolute top-3 left-3 bg-[#44BFE7] text-white text-xs font-bold px-3 py-1 rounded-full shadow-[#44BFE7]/20">
                  {post.categoryLabel}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <h3 className="text-[#0A1628] font-bold text-base leading-snug group-hover:text-[#44BFE7] transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-[#475569] text-sm leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-[#64748B]">
                    {post.date} · {post.author}
                  </span>

                  <a
                    href={post.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#44BFE7] text-xs font-semibold hover:underline"
                  >
                    {t("blog.readMore")} →
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* Skeleton Cards */}
          {skeletonCards.map((card, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm"
            >
              {/* Blurred content */}
              <div className="blur-sm pointer-events-none select-none">
                <div className={`w-full h-48 ${card.color} opacity-20`} />

                <div className="p-6 space-y-3">
                  <div className="w-20 h-5 bg-gray-200 rounded-full" />
                  <div className="w-full h-4 bg-gray-200 rounded-full" />
                  <div className="w-4/5 h-4 bg-gray-200 rounded-full" />
                  <div className="w-3/5 h-4 bg-gray-200 rounded-full" />

                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-8 h-8 bg-gray-200 rounded-full" />
                    <div className="w-24 h-3 bg-gray-200 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Coming Soon overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm">
                <div className="bg-white border border-[#E2E8F0] rounded-2xl px-6 py-4 flex flex-col items-center gap-2 shadow-sm">
                  <HiLockClosed className="text-[#44BFE7] text-2xl" />

                  <span className="text-[#0A1628] font-bold text-sm">
                    {t("blog.comingSoon")}
                  </span>

                  <span className="text-xs text-[#64748B] font-medium px-2 py-0.5 bg-[#F8FAFC] rounded-full">
                    {card.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-[#0A1628] rounded-3xl px-5 sm:px-8 py-8 sm:py-12 text-center shadow-lg">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mb-2">
            {t("blog.ctaTitle")}{" "}
            <span className="text-[#44BFE7]">{t("blog.ctaAccent")}</span>
          </h3>

          <p className="text-white/70 text-sm mb-8 max-w-md mx-auto">
            {t("blog.ctaDescription")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/visualsignsacademy?igsh=dDNsbXBjaXY4bHdi"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-[#F28C38] hover:bg-[#e07a2a] transition text-black font-semibold px-6 py-3 rounded-xl shadow-md"
            >
              <FaInstagram size={18} />
              {t("blog.instagram")}
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/105521060"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-[#44BFE7] hover:bg-[#3baed4] transition text-black font-semibold px-6 py-3 rounded-xl shadow-md"
            >
              <FaLinkedin size={18} />
              LinkedIn
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/213774805709?text=I want to stay updated with VisualSigns!"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 border border-white/30 hover:bg-white/10 transition text-white font-semibold px-6 py-3 rounded-xl"
            >
              <FaWhatsapp size={18} />
              {t("blog.whatsapp")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
