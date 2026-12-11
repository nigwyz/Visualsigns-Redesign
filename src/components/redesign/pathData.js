import {
  BookOpen,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  Handshake,
  Plane,
  TrendingUp,
} from "lucide-react";
import studentPhoto from "../../assets/redesign/student.webp";
import professionalPhoto from "../../assets/redesign/professional.webp";
import buildingPhoto from "../../assets/redesign/building.webp";
import engFlag from "../../assets/eng-flag.png";
import frFlag from "../../assets/fr-flag.png";
import dzFlag from "../../assets/dz-flag.png";

export const AUDIENCES = [
  {
    id: "student",
    icon: GraduationCap,
    tone: "cyan",
    photo: studentPhoto,
    chips: [
      { id: "support", icon: BookOpen, tone: "orange" },
      { id: "abroad", icon: Plane, tone: "cyan" },
    ],
  },
  {
    id: "professional",
    icon: BriefcaseBusiness,
    tone: "orange",
    photo: professionalPhoto,
    chips: [
      { id: "career", icon: TrendingUp, tone: "orange" },
      { id: "immigrate", icon: Plane, tone: "cyan" },
    ],
  },
  {
    id: "b2b",
    icon: Building2,
    tone: "navy",
    photo: buildingPhoto,
    chips: [{ id: "partner", icon: Handshake, tone: "navy" }],
  },
];

export const UI_LANGS = [
  { id: "en", labelKey: "english", flag: engFlag },
  { id: "fr", labelKey: "french", flag: frFlag },
  { id: "ar", labelKey: "arabic", flag: dzFlag },
];

export const STUDY_MODES = ["online", "inPerson"];

export const PATH_STORAGE_KEY = "vs.journey";

export function readStoredPath() {
  try {
    return JSON.parse(sessionStorage.getItem(PATH_STORAGE_KEY) || "null") || {};
  } catch {
    return {};
  }
}

export function savePath(next) {
  const payload = {
    audience: next.audience || "",
    goal: next.goal || "",
    mode: next.mode || "online",
    language: next.language || "",
  };
  try {
    sessionStorage.setItem(PATH_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    /* storage can be blocked in private modes */
  }

  // Keep the selection shareable and survive a reload.
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(payload)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  const query = params.toString();
  window.history.replaceState(
    {},
    "",
    `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`,
  );

  window.dispatchEvent(new CustomEvent("vs:path", { detail: payload }));
  return payload;
}

export function readPathFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    audience: params.get("audience") || "",
    goal: params.get("goal") || "",
    mode: params.get("mode") || "",
    language: params.get("language") || "",
  };
}
