import { useTranslation } from "react-i18next";

export default function Badge({ labelKey }) {
  const { t } = useTranslation();

  return (
    <span
      className="
      text-xs font-semibold
      text-[#44BFE7]
      bg-[#44BFE7]/10
      border border-[#44BFE7]/20
      px-3 py-1 rounded-full
    "
    >
      {t(labelKey)}
    </span>
  );
}
