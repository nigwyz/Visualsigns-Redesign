
import { useEffect } from "react";
import type { PlacementEngine } from "@/lib/placement/engine";
import type { useExamAudio } from "@/components/sites/visualsigns/useExamAudio";
import { PauseIcon, PlayIcon } from "@/components/sites/visualsigns/icons";

interface TestStageProps {
  engine: PlacementEngine;
  audio: ReturnType<typeof useExamAudio>;
}

export function TestStage({ engine, audio }: TestStageProps) {
  const t = engine.t.bind(engine);
  const form = engine.form;
  const item = engine.currentItem;
  const stageIndex = engine.stageIndex;
  const stage = stageIndex >= 0 ? form.stages[stageIndex] : null;

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (engine.screen !== "test" || event.ctrlKey || event.metaKey || event.altKey) return;
      const tag = (event.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return;
      const map: Record<string, number> = {
        a: 0,
        b: 1,
        c: 2,
        d: 3,
        "1": 0,
        "2": 1,
        "3": 2,
        "4": 3,
      };
      const key = event.key.toLowerCase();
      if (key in map) {
        const option = document.querySelectorAll<HTMLButtonElement>("#qOpts .opt")[map[key]];
        if (option) {
          event.preventDefault();
          option.click();
        }
      } else if (key === "0") {
        event.preventDefault();
        engine.answer(-1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [engine]);

  if (!item || !stage) return null;

  const listen = item.t === "listen" && item.au;
  const track = listen && item.au ? form.audio[item.au] : null;
  const used = listen && item.au ? engine.plays(item.au) : 0;
  const remaining = 2 - used;
  const playing = listen && item.au ? audio.playingId === item.au : false;
  const audioLabel = playing
    ? t("audio.playing", { n: used })
    : remaining === 2
      ? t("audio.two")
      : remaining === 1
        ? t("audio.one")
        : t("audio.none");

  const stemParts = item.t === "err" ? null : item.q.split("___");
  const longOptions = item.o.some((option) => option.length > 24);

  return (
    <section className="stage" id="s-q">
      <div className="wrap">
        <div className="panel">
          <div className="topbar">
            <span className="lvpill" id="qLevel">
              <i />
              <span>
                {t("test.level", {
                  lv: item.lv,
                  i: engine.state.i - stage.from + 1,
                  n: stage.n,
                })}
              </span>
            </span>
            <div className="meta">
              <span id="qCount">{t("test.count", { i: engine.state.i + 1, n: form.items.length })}</span>
              <span className="clock" id="qClock">{engine.clock}</span>
            </div>
            <div className="stamps" id="stamps" aria-label={t("test.stamps")}>
              {form.stages.map((stamp, index) => (
                <span key={stamp.lv} className={index < stageIndex ? "got" : undefined}>
                  {stamp.lv}
                </span>
              ))}
            </div>
          </div>

          <div className="qwrap enter" id="qWrap" key={`${engine.state.lang}:${engine.state.i}`}>
            {item.p && form.passages[item.p] ? (
              <div className="passage" id="qPass">
                <b>{form.passages[item.p].title}</b>
                {form.passages[item.p].text}
              </div>
            ) : null}

            {listen && item.au && track ? (
              <div className={`audio${playing ? " playing" : ""}`} id="qAudio">
                <button
                  type="button"
                  id="playBtn"
                  className="playbtn"
                  aria-label={t("audio.play")}
                  disabled={remaining <= 0 && !playing}
                  onClick={() => audio.toggle(item.au as string)}
                >
                  {playing ? <PauseIcon /> : <PlayIcon />}
                </button>
                <div className="ainfo">
                  <span className="atag" id="aTag">
                    {engine.state.lang === "fr"
                      ? "COMPRÉHENSION ORALE · PARTIE "
                      : "LISTENING · PART "}
                    {audio.partNo(item.au)}
                  </span>
                  <b id="aTitle">{track.title}</b>
                  <div className="wave" aria-hidden="true">
                    {Array.from({ length: 18 }).map((_, index) => (
                      <i key={index} />
                    ))}
                  </div>
                  <small id="aLeft">{audioLabel}</small>
                </div>
                <button type="button" className="alink" id="noAudioBtn" onClick={audio.skip}>
                  {t("audio.cant")}
                </button>
              </div>
            ) : null}

            <div className="inst" id="qInst">{form.ins[item.t] || form.ins.q}</div>
            <div className="stem" lang={engine.state.lang} id="qStem">
              {stemParts ? (
                stemParts.map((part, index) => (
                  <span key={index}>
                    {part}
                    {index < stemParts.length - 1 ? (
                      <span className="gap" aria-label="blank" />
                    ) : null}
                  </span>
                ))
              ) : (
                item.o.map((segment, index) => (
                  <span key={index}>
                    <span className="lab">{"ABCD"[index]}</span> {segment}{" "}
                  </span>
                ))
              )}
            </div>

            <div className={`opts${longOptions ? " long" : ""}`} id="qOpts" role="radiogroup">
              {item.o.map((option, index) => (
                <button
                  key={index}
                  type="button"
                  role="radio"
                  aria-checked={engine.state.ans[engine.state.i] === index}
                  lang={engine.state.lang}
                  className={`opt${engine.state.ans[engine.state.i] === index ? " sel" : ""}`}
                  onClick={() => engine.answer(index)}
                >
                  <span className="k">{"ABCD"[index]}</span>
                  <span>{option}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="qfoot">
            <div className="grp">
              <button
                type="button"
                id="backBtn"
                className="pillbtn"
                disabled={engine.prevUsable(engine.state.i) < 0}
                onClick={() => engine.back()}
              >
                {t("test.back")}
              </button>
              <button type="button" className="pillbtn" id="skipBtn" onClick={() => engine.answer(-1)}>
                {t("test.skip")}
              </button>
            </div>
            <button
              type="button"
              id="endBtn"
              className={`pillbtn warn${engine.endArmed ? " armed" : ""}`}
              onClick={() => engine.endTest()}
            >
              {engine.endArmed ? t("test.endConfirm") : t("test.end")}
            </button>
          </div>

          <p className="kbd" dangerouslySetInnerHTML={{ __html: t("test.kbd") }} />
        </div>
      </div>
    </section>
  );
}
