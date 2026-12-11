
import type { PlacementEngine } from "@/lib/placement/engine";
import { BRAND } from "@/lib/placement/brand";
import { SoundOffIcon, SoundOnIcon } from "@/components/sites/visualsigns/icons";

interface HeaderProps {
  engine: PlacementEngine;
  onCta: () => void;
}

export function Header({ engine, onCta }: HeaderProps) {
  const t = engine.t.bind(engine);
  const branches = engine.school.branches.length;
  const contactLabel = branches > 1 ? "contact.branches" : "nav.contact";

  return (
    <header className="site">
      <div className="wrap">
        <a className="logo brand-logo" id="homeLink" href="#top" aria-label={BRAND.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            id="sLogo"
            className="brand-logo-light"
            src={BRAND.logo}
            width={185}
            height={54}
            alt=""
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="brand-logo-dark"
            src={BRAND.logoWhite}
            width={124}
            height={54}
            alt=""
          />
        </a>
        <nav className="nav" aria-label={t("nav.label")}>
          <a href="#how">{t("nav.how")}</a>
          <a href="#levels">{t("nav.levels")}</a>
          <a href="#skills">{t("nav.skills")}</a>
          <a href="#branches">{t(contactLabel)}</a>
        </nav>
        <div className="hdr-actions">
          {engine.settings.uiLangs.length > 1 ? (
            <div className="uisw" role="group" aria-label={t("ui.switch")}>
              {engine.settings.uiLangs.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  lang={lang}
                  aria-pressed={engine.uiLang === lang}
                  title={lang === "ar" ? "العربية" : lang === "fr" ? "Français" : "English"}
                  onClick={() => engine.setUiLanguage(lang)}
                >
                  {lang === "ar" ? "ع" : lang.toUpperCase()}
                </button>
              ))}
            </div>
          ) : null}
          <button
            type="button"
            id="soundBtn"
            className="iconbtn"
            aria-pressed={engine.soundOn}
            aria-label={t("snd.label")}
            title={engine.soundOn ? t("snd.off") : t("snd.on")}
            onClick={() => engine.setSound(!engine.soundOn)}
          >
            <SoundOnIcon />
            <SoundOffIcon />
          </button>
          <a className="cta-mini" id="ctaTop" href="#start" onClick={onCta}>
            {t("cta.start")}
          </a>
        </div>
      </div>
    </header>
  );
}
