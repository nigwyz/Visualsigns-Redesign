export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type Skill = "G" | "V" | "R" | "W" | "L";
export type QuestionType = "gap" | "q" | "err" | "read" | "listen";
export type TestLanguage = "en" | "fr";
export type UiLanguage = "ar" | "fr" | "en";

export interface Passage {
  title: string;
  text: string;
}

export interface AudioTrack {
  title: string;
  rate: number;
  scene: string;
  lines: [string, string][];
}

export interface Question {
  n: number;
  lv: Level;
  sk: Skill;
  t: QuestionType;
  q: string;
  o: string[];
  a: number;
  p?: string;
  au?: string;
  x?: number;
}

export interface Stage {
  lv: Level;
  from: number;
  n: number;
}

export interface Form {
  form: number;
  stages: Stage[];
  passages: Record<string, Passage>;
  items: Question[];
  ins: Record<string, string>;
  audio: Record<string, AudioTrack>;
  master: number;
  stop: number;
  skills: boolean;
}

export interface LanguageBank {
  forms: Form[];
}

export type Bank = Record<TestLanguage, LanguageBank>;

export interface GroupSetting {
  name: string;
  split: boolean;
  at: number;
  low: string;
  high: string;
}

export interface SchoolSettings {
  uiLang: UiLanguage;
  uiLangs: UiLanguage[];
  formal: boolean;
  languages: TestLanguage[];
  maxLevel: Level;
  lvFrom: Level;
  lvTo: Level;
  master: number;
  skillMin: number;
  confirm: boolean;
  fastPass: boolean;
  stop: number;
  groups: Record<Level, GroupSetting>;
  top: string;
}

export interface Branch {
  name: string;
  address: string;
  phone: string;
}

export interface School {
  name: string;
  nameLatin: string;
  city: string;
  phone: string;
  cc: string;
  sheetUrl: string;
  online: boolean;
  logo: string;
  branches: Branch[];
  settings: SchoolSettings;
}

export interface AudioFiles {
  [key: string]: string | { intro?: string; main?: string };
}

export interface TestState {
  lang: TestLanguage;
  clientId: string;
  name: string;
  phone: string;
  branch: string;
  i: number;
  ans: (number | null | undefined)[];
  seen: number;
  done: boolean;
  auto: boolean;
  early: boolean;
  t0: number;
  secs: number;
  date: string | null;
  id: string | null;
  plays: Record<string, number>;
  noAudio: boolean;
  form: number;
  scope: null;
  extra: Partial<Record<Level, [number, number][]>> | null;
  fast: Partial<Record<Level, boolean>> | null;
}

export type Screen = "start" | "test" | "result";

export interface StageResult {
  lv: Level;
  c: number;
  n: number;
  pct: number;
  reached: boolean;
  ok: boolean;
  weak: boolean;
  extra: boolean;
  fast: boolean;
}

export interface SkillResult {
  c: number;
  n: number;
}

export interface ResultFlag {
  key: string;
}

export interface TestResult {
  per: StageResult[];
  ach: number;
  achieved: string;
  course: string;
  total: number;
  n: number;
  flags: string[];
  skills: Partial<Record<Skill, SkillResult>>;
}

export type RecordValue = string | number;
