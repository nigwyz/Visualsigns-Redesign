import rawBank from "@/data/bank.json";
import rawAudioFiles from "@/data/audio-files.json";
import type {
  AudioFiles,
  Bank,
  Form,
  Level,
  Question,
  Stage,
  TestLanguage,
} from "@/types/placement";

export const BANK = rawBank as unknown as Bank;
export const AUDIO_FILES = rawAudioFiles as unknown as AudioFiles;

export function offeredLanguages(languages: TestLanguage[]): TestLanguage[] {
  return languages.filter((lang) => BANK[lang]?.forms?.length);
}

export function getForm(lang: TestLanguage, form: number): Form {
  const forms = BANK[lang].forms;
  const index = Math.max(0, Math.min(forms.length, (form || 1) - 1));
  return forms[index];
}

export function shuffle<T>(values: T[]): T[] {
  const copy = values.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Adds the confirmation questions stored in `extra` to the end of each level.
 * This mirrors the source engine so saved answer indexes stay valid.
 */
export function withExtra(
  lang: TestLanguage,
  form: Form,
  extra: Partial<Record<Level, [number, number][]>> | null,
): Form {
  if (!extra || !Object.keys(extra).length) return form;
  const languageBank = BANK[lang];
  const items: Question[] = [];
  const passages = { ...form.passages };
  const audio = { ...form.audio };

  const stages: Stage[] = form.stages.map((stage) => {
    const from = items.length;
    items.push(...form.items.slice(stage.from, stage.from + stage.n));
    (extra[stage.lv] || []).forEach(([formIndex, itemIndex]) => {
      const source = languageBank.forms[formIndex];
      const item = source?.items[itemIndex];
      if (!item) return;
      const copy: Question = { ...item, x: 1 };
      if (item.p) {
        copy.p = `x${formIndex}:${item.p}`;
        passages[copy.p] = source.passages[item.p];
      }
      if (item.au) audio[item.au] = source.audio[item.au];
      items.push(copy);
    });
    return { ...stage, from, n: items.length - from };
  });

  return { ...form, items, stages, passages, audio };
}

export function audioFile(
  key: string,
  kind: "intro" | "main",
): string | undefined {
  const entry = AUDIO_FILES[key];
  if (!entry) return undefined;
  if (typeof entry === "string") return kind === "main" ? entry : undefined;
  return entry[kind];
}
