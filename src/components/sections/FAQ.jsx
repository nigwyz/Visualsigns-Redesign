import Accordion from "../ui/Accordion";
import { faqData } from "../../data/data";
import { useTranslation } from "react-i18next";

export default function FAQ() {
  const { t } = useTranslation();

  return (
    <section className="w-full bg-[#F8FAFC] py-16 sm:py-20 md:py-24 px-5 sm:px-6 md:px-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-[#44BFE7] font-semibold text-sm uppercase tracking-widest">
            {t("faq.badge")}
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0A1628] mt-2">
            {t("faq.title1")}{" "}
            <span className="text-[#44BFE7]">{t("faq.title2")}</span>
          </h2>

          <div className="w-16 h-1 bg-[#44BFE7] rounded-full mx-auto mt-4" />
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {faqData.map((item) => (
            <Accordion
              key={item.id}
              question={t(`faq.q${item.id}`)}
              answer={t(`faq.a${item.id}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
