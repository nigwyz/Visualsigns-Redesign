import { BANK, getForm, offeredLanguages, shuffle, withExtra } from "@/lib/placement/bank";
import { pct, translate } from "@/lib/placement/i18n";
import {
  branchChoices,
  branchLabel,
  courseText,
  groupFor,
  LEVELS,
  SCHOOL,
  schoolWa,
} from "@/lib/placement/school";
import type {
  Form,
  Level,
  Question,
  RecordValue,
  SchoolSettings,
  Screen,
  Skill,
  Stage,
  TestLanguage,
  TestResult,
  TestState,
  UiLanguage,
} from "@/types/placement";

const KEY = "visualsigns-placement-v1";
const FORMS_KEY = "visualsigns-forms-v1";
const UI_KEY = "visualsigns-ui-lang-v1";
const SOUND_KEY = "visualsigns-sound";
const OUTBOX = "visualsigns-outbox-v1";
const FP = 16;

const SKILLS: Skill[] = ["G", "V", "R", "W", "L"];

function blank(lang: TestLanguage): TestState {
  return {
    lang,
    clientId: newClientId(),
    name: "",
    phone: "",
    branch: "",
    i: 0,
    ans: [],
    seen: 0,
    done: false,
    auto: false,
    early: false,
    t0: 0,
    secs: 0,
    date: null,
    id: null,
    plays: {},
    noAudio: false,
    form: 0,
    scope: null,
    extra: null,
    fast: null,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

function nowStr(): string {
  const date = new Date();
  return (
    date.getFullYear() +
    "-" +
    pad(date.getMonth() + 1) +
    "-" +
    pad(date.getDate()) +
    " " +
    pad(date.getHours()) +
    ":" +
    pad(date.getMinutes())
  );
}

function randomCode(length: number): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(length);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let index = 0; index < length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join("");
}

function newId(): string {
  const date = new Date();
  return (
    "PT" +
    String(date.getFullYear()).slice(2) +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    "-" +
    randomCode(8)
  );
}

function newClientId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `c-${Date.now().toString(36)}-${randomCode(12).toLowerCase()}`;
}

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  return pad(Math.floor(safe / 60)) + ":" + pad(safe % 60);
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "null");
    return (value as T) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage can be unavailable in private mode */
  }
}

function formSignature(item: Question): string {
  return item.q + "|" + item.o.join("|");
}

export class PlacementEngine {
  state: TestState = blank("en");
  screen: Screen = "start";
  uiLang: UiLanguage = SCHOOL.settings.uiLang;
  formal = SCHOOL.settings.formal;
  soundOn = false;
  savedTest: TestState | null = null;
  savedState: "ok" | "fail" | null = null;
  toastText: string | null = null;
  welcomeToken = 0;
  endArmed = false;

  private listeners = new Set<() => void>();
  private version = 0;
  private initialized = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private answerTimer: ReturnType<typeof setTimeout> | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private endTimer: ReturnType<typeof setTimeout> | null = null;
  private busy = false;
  private flushingOutbox = false;
  private formCacheKey = "";
  private formCache: Form | null = null;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = (): number => this.version;

  private emit(): void {
    this.version += 1;
    this.listeners.forEach((listener) => listener());
  }

  init(): void {
    if (this.initialized) return;
    this.initialized = true;

    const storedUi = window.localStorage.getItem(UI_KEY);
    if (storedUi === "ar" || storedUi === "fr" || storedUi === "en") {
      if (SCHOOL.settings.uiLangs.includes(storedUi)) this.uiLang = storedUi;
    }
    const storedSound = window.localStorage.getItem(SOUND_KEY);
    this.soundOn = storedSound ? storedSound === "on" : !this.formal;
    this.formal = SCHOOL.settings.formal;

    const offered = this.offered;
    const saved = this.readSaved();
    if (saved && !saved.clientId) saved.clientId = newClientId();
    if (saved && saved.name) {
      this.savedTest = saved;
      this.state = saved;
    } else {
      this.state = blank(offered[0] || "en");
    }

    this.applyDocument();
    window.addEventListener("online", this.handleOnline);
    this.flushOutbox();
    this.emit();
  }

  destroy(): void {
    this.stopClock();
    if (this.answerTimer) clearTimeout(this.answerTimer);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    if (this.endTimer) clearTimeout(this.endTimer);
    if (typeof window !== "undefined") {
      window.removeEventListener("online", this.handleOnline);
    }
  }

  private handleOnline = (): void => {
    this.flushOutbox();
  };

  private applyDocument(): void {
    if (typeof document === "undefined") return;
    // Keep direction and language on the placement wrapper so the public site
    // (and other routes) are not affected by the test's RTL/LTR state.
    const root = document.querySelector<HTMLElement>(".placement-app");
    if (!root) return;
    root.lang = this.uiLang;
    root.dir = this.uiLang === "ar" ? "rtl" : "ltr";
    root.classList.toggle("formal", this.formal);
    root.classList.toggle("ltr", this.uiLang !== "ar");
  }

  t(key: string, vars?: Record<string, string | number>): string {
    return translate(this.uiLang, this.formal, key, vars);
  }

  tIn(lang: UiLanguage, key: string, vars?: Record<string, string | number>): string {
    return translate(lang, this.formal, key, vars);
  }

  pct(value: number): string {
    return pct(value, this.uiLang);
  }

  get settings(): SchoolSettings {
    return SCHOOL.settings;
  }

  get school(): typeof SCHOOL {
    return SCHOOL;
  }

  get offered(): TestLanguage[] {
    return offeredLanguages(SCHOOL.settings.languages);
  }

  get form(): Form {
    const lang = this.state.lang;
    const index = Math.max(1, this.state.form || 1);
    const key = `${lang}:${index}:${JSON.stringify(this.state.extra || {})}`;
    if (key !== this.formCacheKey || !this.formCache) {
      this.formCacheKey = key;
      this.formCache = withExtra(lang, getForm(lang, index), this.state.extra);
    }
    return this.formCache;
  }

  get languageName(): string {
    return this.state.lang === "en" ? "English" : "Français";
  }

  get branchLabel(): (branch: string) => string {
    return (branch: string) => branchLabel(branch, (key) => this.t(key));
  }

  get branches(): string[] {
    return branchChoices();
  }

  get stageIndex(): number {
    return this.stageOf(this.state.i);
  }

  get currentStage(): Stage | null {
    const index = this.stageIndex;
    return index >= 0 ? this.form.stages[index] : null;
  }

  get currentItem(): Question | null {
    return this.form.items[this.state.i] ?? null;
  }

  get clock(): string {
    return formatClock(this.state.secs);
  }

  get lastShown(): number {
    return Math.max(this.state.seen, this.state.i);
  }

  get itemCount(): number {
    const form = getForm(this.state.lang, 1);
    return form.items.length;
  }

  get stageCount(): number {
    return getForm(this.state.lang, 1).stages.length;
  }

  get minutesLabel(): string {
    const stages = this.stageCount;
    if (SCHOOL.settings.fastPass) return `${stages * 6}–${stages * 12}`;
    return `${stages * 10}–${stages * 15}`;
  }

  get levelsLabel(): string {
    const stages = getForm(this.state.lang, 1).stages;
    return `${stages[0].lv}–${stages[stages.length - 1].lv}`;
  }

  get formCount(): number {
    return BANK[this.state.lang].forms.length;
  }

  langMeta(lang: TestLanguage): string {
    const form = getForm(lang, 1);
    return this.t("lang.meta", {
      name: lang === "fr" ? "Français" : "English",
      n: form.items.length,
      v: BANK[lang].forms.length,
    });
  }

  setTestLanguage(lang: TestLanguage): void {
    if (!this.offered.includes(lang)) return;
    this.state = { ...this.state, lang };
    this.emit();
  }

  setUiLanguage(lang: UiLanguage): void {
    if (!SCHOOL.settings.uiLangs.includes(lang) || this.uiLang === lang) return;
    this.uiLang = lang;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(UI_KEY, lang);
      } catch {
        /* ignore */
      }
    }
    this.applyDocument();
    this.emit();
  }

  setSound(on: boolean): void {
    this.soundOn = on;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(SOUND_KEY, on ? "on" : "off");
      } catch {
        /* ignore */
      }
    }
    this.emit();
  }

  start(input: { name: string; phone: string; branch: string }): string | null {
    const name = input.name.trim();
    if (!name) return "start.nameErr";
    const phone = input.phone.replace(/[^\d+]/g, "");
    if (phone.replace(/\D/g, "").length < 9) return "start.phoneErr";

    const lang = this.state.lang;
    this.state = blank(lang);
    this.state.name = name;
    this.state.phone = phone;
    this.state.branch = input.branch;
    this.state.id = newId();
    this.state.date = nowStr();
    this.state.form = this.pickForm(lang);
    this.state.scope = null;
    this.state.i = 0;
    this.state.seen = 0;
    this.savedTest = null;
    this.savedState = null;
    this.screen = "test";
    this.welcomeToken += 1;
    this.save();
    this.startClock();
    this.queueRecord(this.startRecord(), false);
    this.emit();
    return null;
  }

  resume(): void {
    if (!this.savedTest) return;
    this.state = this.savedTest;
    this.screen = this.state.done ? "result" : "test";
    if (!this.state.done) {
      this.state.seen = Math.max(this.state.seen, this.state.i);
      this.startClock();
    }
    this.emit();
  }

  reset(): void {
    this.stopClock();
    this.clearSaved();
    this.savedTest = null;
    this.savedState = null;
    this.screen = "start";
    this.state = blank(this.offered[0] || "en");
    this.formCache = null;
    this.formCacheKey = "";
    this.emit();
  }

  get result(): TestResult {
    const form = this.form;
    const stages = form.stages;
    const master = SCHOOL.settings.master / 100;
    const per = stages.map((stage, index) => {
      const correct = this.stageScore(index);
      const reached = stage.from <= this.lastShown;
      const total = this.stageN(index);
      const skillsOk = this.skillsOk(index);
      return {
        lv: stage.lv,
        c: correct,
        n: total,
        pct: correct / total,
        reached,
        ok: reached && correct / total >= master && skillsOk,
        weak: reached && correct / total >= master && !skillsOk,
        extra: !!this.state.extra?.[stage.lv],
        fast: !!this.state.fast?.[stage.lv],
      };
    });

    let ach = -1;
    for (let index = 0; index < per.length; index += 1) {
      if (per[index].ok) ach = index;
      else break;
    }

    const first = per[0].lv;
    const last = per[per.length - 1].lv;
    const achieved = ach >= 0 ? per[ach].lv : first === "A1" ? "Pre-A1" : `<${first}`;
    const courseIndex = ach + 1;
    const after = LEVELS[LEVELS.indexOf(last) + 1];
    const course =
      courseIndex < per.length
        ? groupFor(per[courseIndex].lv, per[courseIndex].pct, SCHOOL.settings)
        : after && LEVELS.indexOf(after) <= LEVELS.indexOf(SCHOOL.settings.maxLevel)
          ? groupFor(after, 0, SCHOOL.settings)
          : groupFor(null, 0, SCHOOL.settings);

    const total = per.reduce((sum, item) => sum + item.c, 0);
    const n = per.reduce((sum, item) => sum + item.n, 0);
    const flags: string[] = [];
    if (per.some((item, index) => index > ach + 1 && item.ok)) flags.push("uneven");
    if (
      ach + 1 < per.length &&
      per[ach + 1].reached &&
      per[ach + 1].pct >= master - 0.1 &&
      per[ach + 1].pct < master
    ) {
      flags.push("borderline");
    }
    if (this.state.early) flags.push("early");
    if (ach < 0 && first !== "A1") flags.push("below");
    if (per.some((item) => item.weak)) flags.push("skill");
    if (per.some((item) => item.extra)) flags.push("confirm");
    if (per.some((item) => item.fast)) flags.push("fast");

    const skills: Partial<Record<Skill, { c: number; n: number }>> = {};
    if (form.skills) {
      SKILLS.forEach((skill) => {
        if (form.items.some((item, index) => item.sk === skill && this.usable(index))) {
          skills[skill] = { c: 0, n: 0 };
        }
      });
      for (let index = 0; index <= this.lastShown && index < form.items.length; index += 1) {
        const item = form.items[index];
        const bucket = skills[item.sk];
        if (!bucket || !this.usable(index)) continue;
        bucket.n += 1;
        if (this.isRight(index)) bucket.c += 1;
      }
    }

    const result: TestResult = {
      per,
      ach,
      achieved,
      course,
      total,
      n,
      flags,
      skills,
    };
    return result;
  }

  get minutes(): number {
    return Math.max(1, Math.round(this.state.secs / 60));
  }

  stageOf(k: number): number {
    return this.form.stages.findIndex((stage) => k >= stage.from && k < stage.from + stage.n);
  }

  private touchSeen(): void {
    this.state.seen = Math.max(this.state.seen, this.state.i);
  }

  usable(k: number): boolean {
    const item = this.form.items[k];
    if (!item) return false;
    if (item.t === "listen" && this.state.noAudio) return false;
    if (this.fastSkipped(k)) return false;
    return true;
  }

  private fastSkipped(k: number): boolean {
    if (!this.state.fast) return false;
    const index = this.stageOf(k);
    if (index < 0) return false;
    const stage = this.form.stages[index];
    return !!this.state.fast[stage.lv] && k >= stage.from + FP;
  }

  private nextUsable(k: number): number {
    for (let index = k + 1; index < this.form.items.length; index += 1) {
      if (this.usable(index)) return index;
    }
    return -1;
  }

  prevUsable(k: number): number {
    for (let index = k - 1; index >= 0; index -= 1) {
      if (this.usable(index)) return index;
    }
    return -1;
  }

  private stageN(index: number): number {
    const stage = this.form.stages[index];
    if (!stage) return 1;
    let count = 0;
    for (let k = stage.from; k < stage.from + stage.n; k += 1) {
      if (this.usable(k)) count += 1;
    }
    return count || 1;
  }

  private stageScore(index: number): number {
    const stage = this.form.stages[index];
    if (!stage) return 0;
    let count = 0;
    for (let k = stage.from; k < stage.from + stage.n; k += 1) {
      if (this.isRight(k)) count += 1;
    }
    return count;
  }

  private stageSkill(index: number, skill: Skill): { c: number; n: number } {
    const stage = this.form.stages[index];
    if (!stage) return { c: 0, n: 0 };
    let c = 0;
    let n = 0;
    for (let k = stage.from; k < stage.from + stage.n; k += 1) {
      const item = this.form.items[k];
      if (this.usable(k) && item.sk === skill) {
        n += 1;
        if (this.isRight(k)) c += 1;
      }
    }
    return { c, n };
  }

  private skillsOk(index: number): boolean {
    const minimum = SCHOOL.settings.skillMin / 100;
    if (!minimum) return true;
    return (["R", "L"] as Skill[]).every((skill) => {
      const stats = this.stageSkill(index, skill);
      return !stats.n || stats.c / stats.n >= minimum - 1e-9;
    });
  }

  private isRight(k: number): boolean {
    const item = this.form.items[k];
    return !!item && this.usable(k) && this.state.ans[k] === item.a;
  }

  isAnswerRight(k: number): boolean {
    return this.isRight(k);
  }

  private pickForm(lang: TestLanguage): number {
    const count = BANK[lang].forms.length;
    if (count < 2) return 1;
    if (typeof window !== "undefined") {
      const match = /(?:^|[#&?])v([1-9])\b/i.exec(window.location.hash || "");
      if (match && Number(match[1]) <= count) return Number(match[1]);
    }
    const used = readJson<Record<string, number[]>>(FORMS_KEY, {});
    const recent = (used[lang] || []).slice(-(count - 1));
    const pool: number[] = [];
    for (let v = 1; v <= count; v += 1) {
      if (recent.indexOf(v) < 0) pool.push(v);
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)] || 1;
    used[lang] = (used[lang] || []).concat(chosen).slice(-10);
    writeJson(FORMS_KEY, used);
    return chosen;
  }

  private pickExtra(level: Level): [number, number][] {
    const languageBank = BANK[this.state.lang];
    if (!languageBank.forms || languageBank.forms.length < 2) return [];
    const used = new Set(this.form.items.map(formSignature));
    const current = Math.max(0, (this.state.form || 1) - 1);

    for (let distance = 1; distance < languageBank.forms.length; distance += 1) {
      const formIndex = (current + distance) % languageBank.forms.length;
      const form = languageBank.forms[formIndex];
      const pool: number[] = [];
      form.items.forEach((item, index) => {
        if (item.lv === level && !used.has(formSignature(item))) pool.push(index);
      });

      const group = (skill: Skill, key: "p" | "au"): number[] => {
        const groups: Record<string, number[]> = {};
        pool
          .filter((index) => form.items[index].sk === skill)
          .forEach((index) => {
            const value = String(form.items[index][key] ?? "");
            groups[value] = groups[value] || [];
            groups[value].push(index);
          });
        const best =
          shuffle(Object.values(groups)).sort((a, b) => b.length - a.length)[0] || [];
        return best.slice(0, 2);
      };

      const reading = group("R", "p");
      const listening = this.state.noAudio ? [] : group("L", "au");
      const grammar = shuffle(
        pool.filter((index) => form.items[index].sk === "G"),
      );
      const vocabulary = shuffle(
        pool.filter((index) => form.items[index].sk === "V"),
      );
      const writing = shuffle(
        pool.filter((index) => form.items[index].sk === "W"),
      );

      const want = 10 - reading.length - listening.length;
      const mixed = shuffle([
        ...grammar.slice(0, 3),
        ...vocabulary.slice(0, 2),
        ...writing.slice(0, 1),
      ]);
      const more = [
        ...grammar.slice(3),
        ...vocabulary.slice(2),
        ...writing.slice(1),
      ];
      while (mixed.length < want && more.length) mixed.push(more.shift() as number);
      const out = mixed.slice(0, want).concat(reading, listening);
      if (out.length >= 8) return out.map((index) => [formIndex, index]);
    }
    return [];
  }

  private needConfirm(index: number): boolean {
    const stage = this.form.stages[index];
    if (!SCHOOL.settings.confirm || this.state.extra?.[stage.lv]) return false;
    const ratio = this.stageScore(index) / this.stageN(index);
    const master = SCHOOL.settings.master / 100;
    return Math.abs(ratio - master) < 0.08 || (ratio >= master && !this.skillsOk(index));
  }

  private addExtra(index: number): boolean {
    const stage = this.form.stages[index];
    const end = stage.from + stage.n;
    const extra = this.pickExtra(stage.lv);
    if (!extra.length) return false;

    this.state.ans.splice(end, 0, ...new Array(extra.length).fill(null));
    if (this.state.seen >= end) this.state.seen += extra.length;
    this.state.extra = {
      ...(this.state.extra || {}),
      [stage.lv]: extra,
    };
    this.state.i = this.usable(end) ? end : this.nextUsable(end - 1);
    this.touchSeen();
    this.save();
    this.showToast(
      this.t("conf.toast", {
        lv: stage.lv,
        n: extra.length,
      }),
    );
    this.emit();
    return true;
  }

  private fastCheck(k: number): boolean {
    const stages = this.form.stages;
    const index = this.stageOf(k);
    const stage = stages[index];
    if (
      !SCHOOL.settings.fastPass ||
      index < 0 ||
      index >= stages.length - 1 ||
      stage.n < 30 ||
      this.state.fast?.[stage.lv]
    ) {
      return false;
    }
    const next = this.nextUsable(k);
    if (
      k >= stage.from + FP ||
      (next !== -1 && next < stage.from + FP) ||
      this.state.seen >= stage.from + FP
    ) {
      return false;
    }

    let correct = 0;
    let counted = 0;
    for (let j = stage.from; j < stage.from + FP; j += 1) {
      const item = this.form.items[j];
      if (item.t === "listen" && this.state.noAudio) continue;
      counted += 1;
      if (this.state.ans[j] === item.a) correct += 1;
    }
    if (counted < 12 || correct < counted - 1) return false;

    this.state.fast = { ...(this.state.fast || {}), [stage.lv]: true };
    if (!this.skillsOk(index)) {
      delete this.state.fast[stage.lv];
      return false;
    }
    return true;
  }

  answer(choice: number): void {
    if (this.busy || this.screen !== "test" || this.state.done) return;
    this.busy = true;
    this.state.ans[this.state.i] = choice;
    this.save();
    this.emit();
    const delay = choice === -1 ? 0 : 240;
    this.answerTimer = setTimeout(() => {
      this.busy = false;
      this.next();
    }, delay);
  }

  private next(): void {
    const form = this.form;
    const k = this.state.i;
    const index = this.stageOf(k);
    if (index < 0) return;
    const stage = form.stages[index];
    const fast = this.fastCheck(k);
    const nextIndex = this.nextUsable(k);
    const stageEnd = nextIndex === -1 || this.stageOf(nextIndex) !== index;

    if (fast) {
      this.showToast(this.t("fast.toast", { lv: stage.lv }));
    }
    if (stageEnd && this.needConfirm(index) && this.addExtra(index)) return;
    if (stageEnd && this.stageScore(index) / this.stageN(index) < SCHOOL.settings.stop / 100) {
      this.state.auto = true;
      this.finish();
      return;
    }
    if (nextIndex === -1) {
      this.finish();
      return;
    }

    this.state.i = nextIndex;
    this.touchSeen();
    this.save();
    this.emit();
  }

  back(): void {
    const previous = this.prevUsable(this.state.i);
    if (previous < 0) return;
    this.state.i = previous;
    this.touchSeen();
    this.save();
    this.emit();
  }

  skipListening(): void {
    this.state.noAudio = true;
    this.save();
    this.showToast(this.t("audio.skipped"));
    this.next();
  }

  endTest(): void {
    if (!this.endArmed) {
      this.endArmed = true;
      this.emit();
      this.endTimer = setTimeout(() => {
        this.endArmed = false;
        this.emit();
      }, 4000);
      return;
    }
    this.endArmed = false;
    this.state.early = true;
    this.finish();
  }

  private finish(): void {
    if (this.state.done) return;
    this.stopClock();
    this.state.done = true;
    if (!this.state.date) this.state.date = nowStr();
    if (!this.state.id) this.state.id = newId();
    this.save();
    this.screen = "result";
    this.queueRecord(this.doneRecord(), true);
    this.emit();
  }

  markPlay(key: string): void {
    this.state.plays[key] = (this.state.plays[key] || 0) + 1;
    this.save();
    this.emit();
  }

  plays(key: string): number {
    return this.state.plays[key] || 0;
  }

  canPlay(key: string): boolean {
    return this.plays(key) < 2;
  }

  private startClock(): void {
    this.stopClock();
    this.state.t0 = Date.now() - this.state.secs * 1000;
    this.timer = setInterval(() => {
      this.state.secs = (Date.now() - this.state.t0) / 1000;
      if (Math.round(this.state.secs) % 10 === 0) this.save();
      this.emit();
    }, 1000);
  }

  private stopClock(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private save(): void {
    writeJson(KEY, this.state);
  }

  private readSaved(): TestState | null {
    const saved = readJson<TestState | null>(KEY, null);
    if (!saved || !BANK[saved.lang] || !Array.isArray(saved.ans)) return null;
    return saved;
  }

  private clearSaved(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }

  private showToast(message: string): void {
    this.toastText = message;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastText = null;
      this.emit();
    }, 2600);
    this.emit();
  }

  toast(message: string): void {
    this.showToast(message);
  }

  get summary(): string {
    const result = this.result;
    const form = this.form;
    const lines = [
      this.t("app.title") + (SCHOOL.name ? " — " + SCHOOL.name : ""),
      this.t("sum.id") + ": " + (this.state.id || ""),
      this.t("sum.name") + ": " + this.state.name,
      this.state.phone ? this.t("sum.phone") + ": " + this.state.phone : "",
      this.t("sum.lang") +
        ": " +
        this.languageName +
        (this.state.branch
          ? " · " + this.t("sum.branch") + ": " + this.branchLabel(this.state.branch)
          : ""),
      this.t("sum.date") +
        ": " +
        (this.state.date || "").slice(0, 10) +
        " · " +
        this.t("sum.duration") +
        ": " +
        this.t("sum.min", { n: this.minutes }),
      this.t("sum.achieved") + ": " + result.achieved + " · " + this.t("sum.group") + ": " + result.course,
      this.t("sum.total") + ": " + result.total + "/" + result.n,
      this.t("sum.stages") +
        ": " +
        result.per
          .filter((stage) => stage.reached)
          .map((stage) => stage.lv + " " + stage.c + "/" + stage.n)
          .join(" · "),
      form.skills
        ? this.t("sum.skills") +
          ": " +
          Object.keys(result.skills)
            .map((skill) => {
              const stats = result.skills[skill as Skill];
              const value = stats && stats.n ? Math.round((stats.c / stats.n) * 100) : 0;
              return this.t("sk." + skill) + " " + this.pct(value);
            })
            .join(" · ")
        : "",
      result.flags.length
        ? this.t("sum.notes") + ": " + result.flags.map((flag) => this.flagShort(flag)).join(this.t("sep"))
        : "",
    ];
    return lines.filter(Boolean).join("\n");
  }

  get who(): string {
    return [
      this.state.name,
      this.languageName,
      this.branchLabel(this.state.branch),
      this.t("res.version", { v: this.state.form || 1 }),
      "\u2066" + (this.state.date || "").slice(0, 10) + "\u2069",
    ]
      .filter(Boolean)
      .join(" · ");
  }

  flagText(flag: string): string {
    return this.t("flag." + flag, this.flagVars);
  }

  flagShort(flag: string): string {
    return this.t("flagS." + flag, this.flagVars);
  }

  get flagVars(): Record<string, string | number> {
    const result = this.result;
    return {
      r: "A1",
      lv: "A1",
      w: result.per.filter((item) => item.weak).map((item) => item.lv).join(", "),
      x: result.per.filter((item) => item.extra).map((item) => item.lv).join(", "),
      f: result.per.filter((item) => item.fast).map((item) => item.lv).join(", "),
      s: this.pct(SCHOOL.settings.skillMin),
      p: this.pct(SCHOOL.settings.master),
    };
  }

  canText(achieved: string): string {
    return achieved.charAt(0) === "<"
      ? this.t("can.below", { lv: achieved.slice(1) })
      : this.t("can." + achieved);
  }

  courseFor(course: string): string {
    return courseText(course, SCHOOL.settings, (key, vars) => this.t(key, vars));
  }

  get cheer(): string {
    const result = this.result;
    const name = (this.state.name || "").trim().split(/\s+/)[0] || "";
    const vars = { n: name, passed: result.per.filter((item) => item.ok).length };
    const suffix = name ? "" : ".nn";
    if (result.ach >= 4) return this.t("cheer.r4" + suffix, vars);
    if (result.ach >= 2) return this.t("cheer.r2" + suffix, vars);
    if (result.ach >= 0) return this.t("cheer.r0" + suffix, vars);
    return this.t("cheer.rn" + suffix, vars);
  }

  get title(): string {
    return this.t("res.title", { g: this.result.course });
  }

  get howList(): string[] {
    const form = this.form;
    const stages = form.stages;
    const groups = SCHOOL.settings.groups;
    const splits = LEVELS.filter(
      (level, index) =>
        index <= LEVELS.indexOf(SCHOOL.settings.maxLevel) && groups[level].split,
    );
    const items = [
      this.t("how.l1", {
        n: stages.length,
        list: stages.map((stage) => stage.lv + " (" + stage.n + ")").join(" · "),
      }),
      this.t("how.l2"),
      this.t("how.l3", { p: this.pct(SCHOOL.settings.master) }),
      this.t("how.l4"),
      ...splits.map((level) =>
        this.t("how.split", {
          lv: level,
          at: this.pct(groups[level].at),
          low: groups[level].low,
          high: groups[level].high,
        }),
      ),
      ...(SCHOOL.settings.skillMin
        ? [this.t("how.skill", { s: this.pct(SCHOOL.settings.skillMin) })]
        : []),
      ...(SCHOOL.settings.confirm ? [this.t("how.confirm")] : []),
      ...(SCHOOL.settings.fastPass ? [this.t("how.fast")] : []),
      this.t("how.l6", { p: this.pct(SCHOOL.settings.stop) }),
      this.t("how.l7"),
      this.t("how.l8"),
    ];
    return items;
  }

  get endpoint(): string {
    const configured = import.meta.env.VITE_RESULT_ENDPOINT as string | undefined;
    if (configured) return configured;
    const api = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "");
    return `${api || "/api"}/resultat`;
  }

  get sendHref(): string {
    const record = this.doneRecord();
    const params = new URLSearchParams();
    Object.entries(record).forEach(([key, value]) => {
      params.set(key, String(value));
    });
    return this.endpoint + "?" + params.toString();
  }

  get fileBase(): string {
    return (
      "Placement_" +
      (this.state.name || "result").replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, "_") +
      "_" +
      (this.state.id || "")
    );
  }

  get telegramHref(): string {
    const configured = ((import.meta.env.VITE_TELEGRAM_BOT as string | undefined) || "").replace(
      /^@/,
      "",
    );
    const bot = configured || "VisualSignsResultsBot";
    return (
      `https://t.me/${bot}?start=t_` +
      String(this.state.id || "")
        .replace(/[^A-Za-z0-9_-]/g, "_")
        .slice(0, 60)
    );
  }

  private answersString(): string {
    const form = this.form;
    const last = this.lastShown;
    let out = "";
    for (let k = 0; k < form.items.length; k += 1) {
      const answer = this.state.ans[k];
      out +=
        k > last || this.fastSkipped(k)
          ? "."
          : answer === undefined || answer === null || answer === -1
            ? "-"
            : "ABCD"[answer];
    }
    return out;
  }

  /**
   * Evaluated snapshot for the admin report. It is stored with the attempt so
   * a later change to the question bank cannot rewrite an old result.
   */
  private analysisJson(): string {
    const form = this.form;
    const result = this.result;
    const last = this.lastShown;

    let marks = "";
    for (let k = 0; k < form.items.length; k += 1) {
      marks +=
        k > last || !this.usable(k) ? "." : this.isRight(k) ? "1" : "0";
    }

    const levels: Record<string, { c: number; n: number; reached: boolean; ok: boolean }> = {};
    result.per.forEach((stage) => {
      levels[stage.lv] = {
        c: stage.c,
        n: stage.n,
        reached: stage.reached,
        ok: stage.ok,
      };
    });

    const skills: Record<string, { c: number; n: number }> = {};
    (Object.keys(result.skills) as Skill[]).forEach((skill) => {
      const stats = result.skills[skill];
      if (stats) skills[skill] = { c: stats.c, n: stats.n };
    });

    return JSON.stringify({ marks, levels, skills });
  }

  private baseRecord(): Record<string, RecordValue> {
    const result = this.result;
    return {
      id: this.state.id || "",
      clientId: this.state.clientId,
      date: (this.state.date || "").slice(0, 10),
      time: (this.state.date || "").slice(11, 16),
      name: this.state.name,
      phone: this.state.phone,
      branch: branchLabel(this.state.branch, (key) => this.tIn(SCHOOL.settings.uiLang, key)),
      lang: this.state.lang === "en" ? "English" : "Français",
      achieved: result.achieved,
      course: result.course,
      total: result.total,
      max: result.n,
      minutes: this.minutes,
      form: this.state.form || 1,
      uiLang: this.uiLang,
    };
  }

  doneRecord(): Record<string, RecordValue> {
    const result = this.result;
    const record = this.baseRecord();
    LEVELS.forEach((level) => {
      const stage = result.per.find((item) => item.lv === level);
      record[level] = stage && stage.reached ? stage.c + "/" + stage.n : "";
    });
    SKILLS.forEach((skill) => {
      const stats = result.skills[skill];
      record[skill] = stats && stats.n ? Math.round((stats.c / stats.n) * 100) : "";
    });
    record.flags = result.flags
      .map((flag) => this.tIn(SCHOOL.settings.uiLang, "flagS." + flag, this.flagVars))
      .join(this.tIn(SCHOOL.settings.uiLang, "sep"));
    record.answers = this.answersString();
    record.analysis = this.analysisJson();
    return record;
  }

  private startRecord(): Record<string, RecordValue> {
    return {
      stage: "start",
      id: this.state.id || "",
      clientId: this.state.clientId,
      date: (this.state.date || "").slice(0, 10),
      time: (this.state.date || "").slice(11, 16),
      name: this.state.name,
      phone: this.state.phone,
      branch: branchLabel(this.state.branch, (key) => this.tIn(SCHOOL.settings.uiLang, key)),
      lang: this.state.lang === "en" ? "English" : "Français",
      form: this.state.form || 1,
      uiLang: this.uiLang,
      flags: this.tIn(SCHOOL.settings.uiLang, "rec.incomplete"),
    };
  }

  private queueRecord(record: Record<string, RecordValue>, withStatus: boolean): void {
    void this.postRecord(record)
      .then(() => {
        if (withStatus) {
          this.savedState = "ok";
          this.emit();
        }
      })
      .catch(() => {
        this.pushOutbox(record);
        if (withStatus) {
          this.savedState = "fail";
          this.emit();
        }
      });
  }

  private async postRecord(record: Record<string, RecordValue>): Promise<void> {
    const endpoint = this.endpoint;
    if (!endpoint) return;
    const body = new URLSearchParams();
    Object.entries(record).forEach(([key, value]) => body.set(key, String(value)));

    // The API allows the public site's origin through CORS, so the response is
    // readable. A failed save stays in the outbox and is retried later.
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body,
      cache: "no-store",
      mode: "cors",
    });
    if (!response.ok) throw new Error("save failed");
  }

  private pushOutbox(record: Record<string, RecordValue>): void {
    const outbox = readJson<Record<string, RecordValue>[]>(OUTBOX, []);
    outbox.push(record);
    writeJson(OUTBOX, outbox.slice(-200));
  }

  private async flushOutbox(): Promise<void> {
    if (typeof window === "undefined" || this.flushingOutbox) return;
    const endpoint = this.endpoint;
    if (!endpoint) return;
    this.flushingOutbox = true;
    try {
      let outbox = readJson<Record<string, RecordValue>[]>(OUTBOX, []);
      while (outbox.length) {
        await this.postRecord(outbox[0]);
        outbox = outbox.slice(1);
        writeJson(OUTBOX, outbox);
      }
    } catch {
      /* keep the remaining records for the next online event */
    } finally {
      this.flushingOutbox = false;
    }
  }

  waNumber(): string {
    return schoolWa(this.state.branch);
  }
}
