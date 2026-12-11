import rawSchool from "@/data/school.json";
import type {
  Branch,
  Level,
  School,
  SchoolSettings,
  TestLanguage,
  UiLanguage,
} from "@/types/placement";

export const SCHOOL = rawSchool as unknown as School;
export const LEVELS: Level[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const ONLINE_BRANCH = "@online";
export const UNDECIDED_BRANCH = "@undecided";

export function isTestLanguage(value: string): value is TestLanguage {
  return value === "en" || value === "fr";
}

export function isUiLanguage(value: string | null): value is UiLanguage {
  return value === "ar" || value === "fr" || value === "en";
}

export function branchChoices(school: School = SCHOOL): string[] {
  const choices = school.branches.map((branch) => branch.name);
  if (school.online) choices.push(ONLINE_BRANCH);
  if (choices.length > 1) choices.push(UNDECIDED_BRANCH);
  return choices;
}

export function branchLabel(
  branch: string,
  translate: (key: string) => string,
): string {
  if (branch === ONLINE_BRANCH) return translate("branch.online");
  if (branch === UNDECIDED_BRANCH) return translate("branch.undecided");
  return branch;
}

export function schoolPhones(school: School = SCHOOL): Branch[] {
  if (school.branches.length) {
    return school.branches.map((branch) => ({
      ...branch,
      phone: branch.phone || school.phone,
    }));
  }
  if (school.phone || school.city) {
    return [
      {
        name: school.name,
        address: school.city,
        phone: school.phone,
      },
    ];
  }
  return [];
}

export function groupLevel(course: string, settings: SchoolSettings): Level | "top" | "" {
  for (const level of LEVELS) {
    const group = settings.groups[level];
    if (
      course === group.name ||
      (group.split && (course === group.low || course === group.high))
    ) {
      return level;
    }
  }
  return course === settings.top ? "top" : "";
}

export function groupFor(
  level: Level | null,
  score: number,
  settings: SchoolSettings,
): string {
  if (!level) return settings.top;
  const group = settings.groups[level];
  if (group.split) return score * 100 < group.at ? group.low : group.high;
  return group.name;
}

export function courseText(
  course: string,
  settings: SchoolSettings,
  translate: (key: string, vars?: Record<string, string | number>) => string,
): string {
  const level = groupLevel(course, settings);
  if (level === "top") return translate("course.top", { g: course });
  if (level === "A1" && settings.groups.A1.split && course === settings.groups.A1.low) {
    return translate("course.starter", { g: course });
  }
  return level ? translate(`course.${level}`, { g: course }) : course;
}

export function internationalNumber(phone: string, school: School = SCHOOL): string {
  const trimmed = String(phone || "").trim();
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "";
  if (trimmed.charAt(0) === "+") return digits;
  if (digits.indexOf("00") === 0) return digits.slice(2);
  return digits.charAt(0) === "0" ? school.cc + digits.slice(1) : digits;
}

export function schoolWa(branch: string, school: School = SCHOOL): string {
  const match = school.branches.find((item) => item.name === branch);
  return internationalNumber(
    (match && match.phone) || school.phone || school.branches[0]?.phone || "",
    school,
  );
}
