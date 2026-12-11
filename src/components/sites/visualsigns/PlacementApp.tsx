import { useEffect, useState, useSyncExternalStore } from "react";
import { Header } from "@/components/sites/visualsigns/Header";
import { HomeSections } from "@/components/sites/visualsigns/HomeSections";
import { TestStage } from "@/components/sites/visualsigns/TestStage";
import { ResultStage } from "@/components/sites/visualsigns/ResultStage";
import { useExamAudio } from "@/components/sites/visualsigns/useExamAudio";
import { PlacementEngine } from "@/lib/placement/engine";
import { BRAND } from "@/lib/placement/brand";

function Footer({ engine }: { engine: PlacementEngine }) {
  const t = engine.t.bind(engine);
  return (
    <footer className="site-foot">
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="foot-logo foot-logo-light" src={BRAND.logo} alt={BRAND.name} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="foot-logo foot-logo-dark" src={BRAND.logoWhite} alt={BRAND.name} />
        <span className="foot-tagline">{BRAND.tagline}</span>
        <span>{t("foot.cefr")}</span>
        <span className="copyr" dir="ltr">
          {BRAND.copyright}
        </span>
        <a href={BRAND.website} target="_blank" rel="noopener" style={{ color: "inherit" }}>
          {t("foot.privacy")} · Privacy · Données personnelles (18-07)
        </a>
        <a href={`mailto:${BRAND.email}`} style={{ color: "inherit" }}>
          {BRAND.email}
        </a>
        <span className="foot-social" dir="ltr">
          <a href={BRAND.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
          <a href={BRAND.facebook} target="_blank" rel="noopener">
            Facebook
          </a>
          <a href={BRAND.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={BRAND.youtube} target="_blank" rel="noopener">
            YouTube
          </a>
        </span>
      </div>
    </footer>
  );
}

function WelcomePill({
  visible,
  language,
  onClose,
}: {
  visible: boolean;
  language: "en" | "fr";
  onClose: () => void;
}) {
  if (!visible) return null;
  const name = <b className="en">{BRAND.name}</b>;
  return (
    <div className="wpill" id="wpill">
      <span className="bars">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span id="wpillTxt" className="en" dir="ltr">
        {language === "fr" ? (
          <>Bienvenue au test de positionnement de {name}</>
        ) : (
          <>Welcome to the {name} placement test</>
        )}
      </span>
      <button type="button" aria-label="Close" onClick={onClose}>
        ✕
      </button>
    </div>
  );
}

export default function PlacementApp() {
  const [engine] = useState(() => new PlacementEngine());
  useSyncExternalStore(engine.subscribe, engine.getSnapshot, () => 0);
  const audio = useExamAudio(engine);

  useEffect(() => {
    engine.init();
    return () => engine.destroy();
  }, [engine]);

  function focusStart() {
    window.setTimeout(() => {
      document.getElementById("name")?.focus({ preventScroll: true });
    }, 450);
  }

  return (
    <div
      className={`placement-app${engine.screen !== "start" ? " mode-test" : ""}`}
      data-theme="light"
      dir={engine.uiLang === "ar" ? "rtl" : "ltr"}
      lang={engine.uiLang}
    >
      <Header engine={engine} onCta={focusStart} />
      <main id="top">
        {engine.screen === "start" ? <HomeSections engine={engine} /> : null}
        {engine.screen === "test" ? <TestStage engine={engine} audio={audio} /> : null}
        {engine.screen === "result" ? <ResultStage engine={engine} /> : null}
      </main>
      <Footer engine={engine} />
      <div className={`toast${engine.toastText ? " on" : ""}`} role="status" aria-live="polite">
        {engine.toastText}
      </div>
      <WelcomePill
        visible={audio.welcomeVisible}
        language={engine.state.lang}
        onClose={audio.dismissWelcome}
      />
      <canvas id="confetti" aria-hidden="true" />
    </div>
  );
}
