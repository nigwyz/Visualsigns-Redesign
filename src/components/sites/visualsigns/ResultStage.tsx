
import { useEffect, useState } from "react";
import type { PlacementEngine } from "@/lib/placement/engine";
import { BRAND } from "@/lib/placement/brand";
import { schoolPhones } from "@/lib/placement/school";
import type { Skill, StageResult } from "@/types/placement";
import { downloadXlsx } from "@/components/sites/visualsigns/exports";

interface ResultStageProps {
  engine: PlacementEngine;
}

function Bar({
  label,
  correct,
  total,
  state,
  right,
}: {
  label: string;
  correct: number;
  total: number;
  state: "pass" | "fail" | "none";
  right: string;
}) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setWidth(total ? (correct / total) * 100 : 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [correct, total]);
  return (
    <div className={`lv ${state}`}>
      <b>{label}</b>
      <div className="trk">
        <i style={{ width: `${width}%` }} />
      </div>
      <span className="n" dir="ltr">
        {right}
      </span>
    </div>
  );
}

function levelState(stage: StageResult): "pass" | "fail" | "none" {
  if (!stage.reached) return "none";
  return stage.ok ? "pass" : "fail";
}

export function ResultStage({ engine }: ResultStageProps) {
  const t = engine.t.bind(engine);
  const form = engine.form;
  const result = engine.result;
  const [busy, setBusy] = useState<"xlsx" | null>(null);
  const phones = schoolPhones().filter((phone) => phone.phone);

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(engine.summary);
      engine.toast(t("copy.done"));
    } catch {
      const area = document.createElement("textarea");
      area.value = engine.summary;
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      engine.toast(ok ? t("copy.done") : t("copy.manual"));
    }
  }

  async function exportXlsx() {
    setBusy("xlsx");
    try {
      await downloadXlsx(engine);
      engine.toast(t("dl.done"));
    } catch {
      engine.toast(t("dl.xlsxFail"));
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="stage" id="s-r">
      <div className="wrap">
        <div className="ticket">
          <div className="main">
            <div className="kicker">{t("res.kicker")}</div>
            <p className="cheer" id="rCheer">{engine.cheer}</p>
            <h1 id="rTitle">{engine.title}</h1>
            <p className="who" id="rSub">{engine.who}</p>
          </div>
          <div className="stub">
            <small>{t("res.yourGroup")}</small>
            <strong
              id="rCourse"
              className={
                result.course.length > 7
                  ? "xlong"
                  : result.course.length > 4
                    ? "long"
                    : undefined
              }
            >
              {result.course}
            </strong>
            <small id="rIdSmall">{engine.state.id}</small>
          </div>
        </div>

        <div className="tiles">
          <div className="tile">
            <strong id="tAch" dir="ltr">{result.achieved}</strong>
            <span>{t("res.achieved")}</span>
          </div>
          <div className="tile">
            <strong id="tTot">
              {result.total}/{result.n}
            </strong>
            <span>{t("res.total")}</span>
          </div>
          <div className="tile">
            <strong id="tDur">{engine.minutes}′</strong>
            <span>{t("res.duration")}</span>
          </div>
        </div>

        <div className="what" id="rWhat">
          <b>{t("res.whatLevel", { lv: result.achieved })}</b>
          <div>{engine.canText(result.achieved)}</div>
          <b style={{ marginTop: 8 }}>{t("res.whatGroup")}</b>
          <div>{engine.courseFor(result.course)}</div>
        </div>

        <div id="rFlags">
          {result.flags.map((flag) => (
            <div className="flag" key={flag}>
              {engine.flagText(flag)}
            </div>
          ))}
        </div>

        <div className="card">
          <h2>{t("res.levelsTitle")}</h2>
          <div className="legend">
            <span>
              <i style={{ background: "var(--teal)" }} />
              <span id="legPass">{t("res.legPass", { p: engine.pct(engine.settings.master) })}</span>
            </span>
            <span>
              <i style={{ background: "var(--orange)" }} />
              <span>{t("res.legFail")}</span>
            </span>
            <span>{t("res.legNone")}</span>
          </div>
          <div className="bars" id="rLevels">
            {result.per.map((stage) => (
              <Bar
                key={stage.lv}
                label={stage.lv}
                correct={stage.c}
                total={stage.n}
                state={levelState(stage)}
                right={stage.reached ? `${stage.c} / ${stage.n}` : "—"}
              />
            ))}
          </div>
          {form.skills ? (
            <div id="skillBox">
              <h2 style={{ marginTop: 26 }}>{t("res.skillsTitle")}</h2>
              <div className="bars" id="rSkills">
                {(Object.keys(result.skills) as Skill[]).map((skill) => {
                  const stats = result.skills[skill];
                  if (!stats) return null;
                  return (
                    <Bar
                      key={skill}
                      label={t("sk." + skill)}
                      correct={stats.c}
                      total={stats.n}
                      state="pass"
                      right={stats.n ? engine.pct(Math.round((stats.c / stats.n) * 100)) : "—"}
                    />
                  );
                })}
              </div>
              <p className="note">{t("res.skillsNote")}</p>
            </div>
          ) : null}
          <details className="how">
            <summary>{t("res.howTitle")}</summary>
            <ul id="howList">
              {engine.howList.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </details>
        </div>

        <div className="card">
          <h2>{t("res.saveTitle")}</h2>
          <div className="summary" id="rSummary">
            {engine.summary}
          </div>
          <div className="actions">
            {engine.savedState ? (
              <p id="saveState" className={`savest wide ${engine.savedState === "ok" ? "ok" : "no"}`}>
                {engine.savedState === "ok" ? t("save.ok") : t("save.fail")}
              </p>
            ) : null}
            {engine.savedState !== "ok" ? (
              <a
                id="sendBtn"
                className="btn primary wide"
                href={engine.sendHref}
                target="_blank"
                rel="noopener"
              >
                {t("res.send")}
              </a>
            ) : null}
            {engine.state.id ? (
              <a
                id="registerBtn"
                className="btn primary wide"
                href={`/?placement=${encodeURIComponent(engine.state.id)}#register`}
              >
                {t("res.register")}
              </a>
            ) : null}
            {engine.state.id ? (
              <a
                id="waBtn"
                className="btn primary wide"
                href={engine.telegramHref}
                target="_blank"
                rel="noopener"
              >
                {t("res.telegram")}
              </a>
            ) : null}
            <button
              type="button"
              id="xlsxBtn"
              className="btn ghost"
              onClick={exportXlsx}
              disabled={busy !== null}
            >
              {t("res.xlsx")}
            </button>
            <button type="button" id="copyBtn" className="btn ghost wide" onClick={copySummary}>
              {t("res.copy")}
            </button>
          </div>
          <p className="note">{t("res.oral")}</p>
          {phones.length ? (
            <div className="contact" id="rContact">
              {phones.map((phone) => (
                <div key={phone.name}>
                  <span>
                    {[phone.name, phone.address].filter(Boolean).join(" — ")}
                  </span>
                  <b>{phone.phone}</b>
                </div>
              ))}
              <div>
                <span>Email</span>
                <b>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </b>
              </div>
              <div>
                <span>Web</span>
                <b>
                  <a href={BRAND.website} target="_blank" rel="noopener">
                    visualsignsacademy.com
                  </a>
                </b>
              </div>
            </div>
          ) : null}
        </div>

        <div style={{ marginTop: 20, display: "flex", justifyContent: "center" }}>
          <button type="button" id="againBtn" className="btn ghost" onClick={() => engine.reset()}>
            {t("res.again")}
          </button>
        </div>
      </div>
    </section>
  );
}
