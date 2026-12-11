
import { useState } from "react";
import type { FormEvent } from "react";
import type { Level } from "@/types/placement";
import type { PlacementEngine } from "@/lib/placement/engine";
import { BRAND } from "@/lib/placement/brand";
import { LEVELS, schoolPhones } from "@/lib/placement/school";
import {
  ArrowIcon,
  GrammarIcon,
  ListeningIcon,
  ReadingIcon,
  VocabularyIcon,
  WritingIcon,
} from "@/components/sites/visualsigns/icons";

interface HomeProps {
  engine: PlacementEngine;
}

function StartCard({ engine }: HomeProps) {
  const t = engine.t.bind(engine);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [branch, setBranch] = useState(engine.branches[0] || "");
  const languages = engine.offered;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problem = engine.start({ name, phone, branch });
    setError(problem);
    if (!problem) {
      setName("");
      setPhone("");
    }
  }

  return (
    <div className="startcard" id="start">
      <h2>{t("start.title")}</h2>
      <p className="sub">{t("start.sub")}</p>
      <div className={`langs${languages.length < 2 ? " single" : ""}`} id="langs" role="group" aria-label={t("start.langs")}>
        {(["en", "fr"] as const).map((lang) => {
          if (!languages.includes(lang)) return null;
          return (
            <button
              key={lang}
              type="button"
              className="lang"
              aria-pressed={engine.state.lang === lang}
              onClick={() => engine.setTestLanguage(lang)}
            >
              <span className="flag">{lang.toUpperCase()}</span>
              <span>
                <b>{t("lang." + lang)}</b>
                <small className="lmeta">{engine.langMeta(lang)}</small>
              </span>
            </button>
          );
        })}
      </div>

      {engine.savedTest && engine.savedTest.name ? (
        <div className="resume" id="resumeBox">
          <div>
            <b id="resumeTitle">{engine.savedTest.done ? t("resume.done") : t("resume.open")}</b>
            <small id="resumeSub">
              {engine.savedTest.name} · {engine.savedTest.lang === "en" ? "English" : "Français"}
              {engine.savedTest.done
                ? ""
                : " · " + t("resume.q", { n: engine.savedTest.i + 1 })}
            </small>
          </div>
          <button type="button" className="btn teal" id="resumeBtn" onClick={() => engine.resume()}>
            {engine.savedTest.done ? t("resume.view") : t("resume.go")}
          </button>
        </div>
      ) : null}

      <form id="startForm" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="name">{t("start.name")}</label>
          <input
            id="name"
            autoComplete="name"
            placeholder={t("start.namePh")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
        <div className="row">
          <div className="field">
            <label htmlFor="phone">{t("start.phone")}</label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0550 00 00 00"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="branch">{t("start.branch")}</label>
            <select
              id="branch"
              value={branch}
              onChange={(event) => setBranch(event.target.value)}
            >
              {engine.branches.map((choice) => (
                <option key={choice} value={choice}>
                  {engine.branchLabel(choice)}
                </option>
              ))}
            </select>
          </div>
        </div>
        {error === "start.nameErr" ? <p className="err" id="nameErr">{t("start.nameErr")}</p> : null}
        {error === "start.phoneErr" ? <p className="err" id="phoneErr">{t("start.phoneErr")}</p> : null}
        <button className="btn primary block" type="submit">
          <span>{t("start.go")}</span>
          <ArrowIcon />
        </button>
      </form>
      <p className="fine" style={{ marginBottom: 4 }}>
        {t("start.privacy")} ·{" "}
        <a
          href={BRAND.website}
          target="_blank"
          rel="noopener"
          style={{ color: "inherit", textDecoration: "underline" }}
        >
          {t("start.privacyMore")}
        </a>
      </p>
      <p className="fine">{t("start.fine")}</p>
    </div>
  );
}

export function HomeSections({ engine }: HomeProps) {
  const t = engine.t.bind(engine);
  const settings = engine.settings;
  const school = engine.school;
  const phones = schoolPhones();
  const branchTitle =
    phones.length > 1
      ? school.city
        ? t("contact.branchesIn", { city: school.city })
        : t("contact.branches")
      : t("contact.title");

  const skills = [
    { key: "G", Icon: GrammarIcon },
    { key: "V", Icon: VocabularyIcon },
    { key: "R", Icon: ReadingIcon },
    { key: "L", Icon: ListeningIcon },
    { key: "W", Icon: WritingIcon },
  ];

  async function copyPhone(phone: string) {
    const compact = phone.replace(/\s+/g, "");
    try {
      await navigator.clipboard.writeText(compact);
      engine.toast(t("copy.phone", { n: compact }));
    } catch {
      engine.toast(t("copy.phoneShow", { n: compact }));
    }
  }

  return (
    <div id="s-start">
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow">{t("hero.eyebrow")}</span>
            <h1 dangerouslySetInnerHTML={{ __html: t("hero.title") }} />
            <p className="lead" id="heroLead">
              {t("hero.lead", { max: settings.maxLevel })}
            </p>
            <p className="brand-tagline" dir="ltr">
              {BRAND.tagline}
            </p>
            <div className="chips">
              <div className="chip">
                <strong dir="ltr">{engine.itemCount}</strong>
                <span>{t("chip.questions")}</span>
              </div>
              <div className="chip">
                <strong dir="ltr">{engine.levelsLabel}</strong>
                <span>{t("chip.stages.6")}</span>
              </div>
              <div className="chip">
                <strong dir="ltr">{engine.minutesLabel}</strong>
                <span>{t("chip.minutes")}</span>
              </div>
              <div className="chip">
                <strong>5</strong>
                <span>{t("chip.versions")}</span>
              </div>
            </div>
          </div>
          <StartCard engine={engine} />
        </div>
      </section>

      <section className="band" id="how">
        <div className="wrap">
          <h2>{t("how.title")}</h2>
          <p className="intro">{t("how.intro")}</p>
          <div className="steps">
            {[1, 2, 3, 4].map((step) => (
              <div className="step" key={step}>
                <div className="n">{step}</div>
                <h3>{t(`how.s${step}`)}</h3>
                <p>{t(`how.s${step}p`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="levels">
        <div className="wrap">
          <h2>{t("levels.title.6")}</h2>
          <p className="intro">{t("levels.intro")}</p>
          <div className="levels">
            {LEVELS.map((level: Level) => {
              const group = settings.groups[level];
              const suffix = group.split
                ? ` · ${group.low} / ${group.high}`
                : group.name !== level
                  ? ` · ${group.name}`
                  : "";
              return (
                <div className="lvcard" data-lv={level} key={level}>
                  <div className="tag">{level}</div>
                  <div>
                    <small>
                      {t(`lv.${level}.k`)}
                      {suffix}
                    </small>
                    <h3>{t(`lv.${level}.t`)}</h3>
                    <p>{t(`lv.${level}.p`)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band" id="skills">
        <div className="wrap">
          <h2>{t("skills.title")}</h2>
          <p className="intro">{t("skills.intro")}</p>
          <div className="skills">
            {skills.map(({ key, Icon }) => (
              <div className="skill" key={key}>
                <div className="ic">
                  <Icon />
                </div>
                <h3>{t(`sk.${key}`)}</h3>
                <p>{t(`sk.${key}p`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="branches">
        <div className="wrap">
          <h2>{branchTitle}</h2>
          <p className="intro">{t("contact.intro")}</p>
          <div className="branches" id="brCards">
            {phones.map((branch) => (
              <div className="branch" key={branch.name}>
                <h3>{BRAND.name}</h3>
                <p className="branch-place">{branch.name}</p>
                {branch.address ? <p>{branch.address}</p> : null}
                <div className="branch-links">
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  <a href={BRAND.website} target="_blank" rel="noopener">
                    visualsignsacademy.com
                  </a>
                </div>
                {branch.phone ? (
                  <>
                    <div className="ph">{branch.phone}</div>
                    <button
                      type="button"
                      className="copyph"
                      onClick={() => copyPhone(branch.phone)}
                    >
                      {t("contact.copy")}
                    </button>
                  </>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
