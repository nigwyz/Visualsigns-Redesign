import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { API_URL } from "../../lib/api";
import { readPathFromUrl, readStoredPath } from "../redesign/pathData";

const FALLBACK_CATEGORIES = ["languages", "trainings", "workshops", "baking"];

const FALLBACK_SUB_COURSES = {
  languages: ["English", "French", "Spanish", "Turkish"],
  trainings: [
    "Microsoft Office",
    "Graphic Design for Professionals",
    "Canva for Beginners",
    "How to Teach Online",
  ],
  workshops: ["ESP at University: A Practical Guide for Part-Time English Lecturers"],
  baking: [
    "3D Fruits Course",
    "Professional Appetizers",
    "Traditional & Modern Desserts",
    "Cake Design",
  ],
};

export default function RegisterInterest() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const placementCode = (searchParams.get("placement") || "").trim().toUpperCase();

  const [placement, setPlacement] = useState(null);
  const [placementError, setPlacementError] = useState(false);
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [subCourses, setSubCourses] = useState(FALLBACK_SUB_COURSES);
  const [categoryLabels, setCategoryLabels] = useState({});

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    course: "",
    subCourse: "",
    studyMode: "",
    hearAbout: "",
    referrer: "",
    comments: "",
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Prefill from the "Choose your path" selection (hero cards + format/language).
  useEffect(() => {
    const languageNames = { en: "English", fr: "French", ar: "Arabic" };

    const applyPath = (selection) => {
      if (placementCode) return;
      const audience = selection?.audience;
      if (!audience) return;

      const course = audience === "b2b" ? "trainings" : "languages";
      const subCourse = audience === "b2b" ? "" : "Languages";
      const studyMode =
        selection.mode === "inPerson" ? "In Person" : selection.mode === "online" ? "Online" : "";
      const preferred = languageNames[selection.language];

      setForm((previous) => ({
        ...previous,
        course: previous.course || course,
        subCourse: previous.subCourse || subCourse,
        studyMode: previous.studyMode || studyMode,
        comments:
          previous.comments || (preferred ? `Preferred language: ${preferred}` : ""),
      }));
    };

    applyPath({ ...readStoredPath(), ...readPathFromUrl() });
    const listener = (event) => applyPath(event.detail);
    window.addEventListener("vs:path", listener);
    return () => window.removeEventListener("vs:path", listener);
  }, [placementCode]);

  useEffect(() => {
    if (!showSuccess) return;
    const timer = setTimeout(() => setShowSuccess(false), 4000);
    return () => clearTimeout(timer);
  }, [showSuccess]);

  useEffect(() => {
    if (!placementCode) return;
    let cancelled = false;

    (async () => {
      try {
        const response = await fetch(
          `${API_URL}/placement/public/${encodeURIComponent(placementCode)}`,
        );
        const payload = await response.json();
        if (!response.ok || !payload?.success || !payload.data) {
          throw new Error("placement not found");
        }
        if (cancelled) return;

        const result = payload.data;
        setPlacement(result);
        setForm((previous) => ({
          ...previous,
          fullName: result.name || previous.fullName,
          phone: result.phone || previous.phone,
          course: "languages",
          subCourse: "Languages",
          comments:
            previous.comments ||
            `Placement test: ${result.level} — ${result.course} (${result.code})`,
        }));

        window.setTimeout(() => {
          document
            .getElementById("register")
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 150);
      } catch {
        if (!cancelled) setPlacementError(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [placementCode]);

  const resetForm = () =>
    setForm({
      fullName: "",
      phone: "",
      email: "",
      course: "",
      subCourse: "",
      studyMode: "",
      hearAbout: "",
      referrer: "",
      comments: "",
    });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [catRes, courseRes] = await Promise.all([
          fetch(`${API_URL}/categories`),
          fetch(`${API_URL}/courses`),
        ]);
        const catData = await catRes.json();
        const courseData = await courseRes.json();
        if (cancelled || !catData?.success || !courseData?.success) return;

        const cats = catData.data.map((c) => c.name);
        const subs = {};
        const labels = {};
        catData.data.forEach((c) => {
          subs[c.name] = [];
          labels[c.name] = c.label;
        });
        courseData.data.forEach((c) => {
          if (c.status === "available" && subs[c.category]) {
            subs[c.category].push(c.title);
          }
        });

        setCategories(cats);
        setSubCourses(subs);
        setCategoryLabels(labels);
      } catch {
        // keep fallback data
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "course" ? { subCourse: "" } : {}),
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleRadioChange = (value) => {
    setForm((prev) => ({ ...prev, studyMode: value }));
    if (errors.studyMode) {
      setErrors((prev) => ({ ...prev, studyMode: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim())
      newErrors.fullName = t("register.fullNameRequired");
    if (!form.phone.trim()) newErrors.phone = t("register.phoneRequired");
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = t("register.emailInvalid");
    }
    if (!form.course) newErrors.course = t("register.courseRequired");
    if (form.course && subCourses[form.course]?.length > 0 && !form.subCourse)
      newErrors.subCourse = t("register.subCourseRequired");
    if (!form.studyMode) newErrors.studyMode = t("register.studyModeRequired");
    if (!form.hearAbout) newErrors.hearAbout = t("register.hearAboutRequired");
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch(`${API_URL}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          studyMode: form.studyMode,
          category: form.course,
          subCourse: form.subCourse,
          source: form.hearAbout,
          referrer: form.referrer.trim(),
          comments: form.comments.trim(),
          ...(placement ? { placementCode: placement.code } : {}),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setShowSuccess(true);
      resetForm();
    } catch (err) {
      setSubmitError(err.message || "Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full bg-white border border-[#E2E8F0] rounded-xl text-[#0A1628] placeholder-[#94A3B8] font-sans text-[15px] px-3.5 py-[13px] outline-none transition-all duration-150 appearance-none";
  const inputFocus =
    "focus:border-[#44BFE7] focus:shadow-[0_0_0_4px_rgba(68,191,231,0.14)]";
  const inputError =
    "!border-red-500 !shadow-[0_0_0_4px_rgba(255,107,107,0.12)]";

  const inputClass = (name) =>
    `${inputBase} ${inputFocus} ${errors[name] ? inputError : ""}`;

  const labelClass =
    "flex items-baseline gap-[7px] text-[13.5px] font-semibold text-[#0A1628] mb-[9px] tracking-[0.01em]";
  const reqClass = "text-[#F28C38] text-[13px]";
  const optClass = "text-[#94A3B8] font-medium text-[12px] normal-case";
  const errClass = "text-[12.5px] text-red-500 mt-[7px]";

  const selectArrow = (
    <div className="absolute right-[15px] top-1/2 w-[9px] h-[9px] border-r-[1.6px] border-b-[1.6px] border-[#94A3B8] translate-y-[-65%] rotate-45 pointer-events-none" />
  );

  return (
    <section
      id="register"
      className="w-full relative overflow-hidden py-16 sm:py-20 md:py-28 px-5 sm:px-6 md:px-16 scroll-mt-20"
    >
      <div className="max-w-[600px] mx-auto relative z-10">
        <div className="flex items-center gap-[10px] text-[13px] tracking-[0.14em] uppercase font-bold text-[#44BFE7] mb-[14px]">
          <div className="w-[22px] h-[1.5px] bg-[#44BFE7]" />
          {t("register.badge")}
        </div>

        <div className="flex-col flex items-center">
          <h2 className="font-extrabold text-[clamp(28px,4vw,38px)] leading-[1.15] text-[#0A1628] mb-[10px] tracking-[-0.01em]">
            {t("register.title")}
          </h2>

          <p className="text-[#64748B] text-[15.5px] leading-[1.6] mb-9 max-w-[46ch]">
            {t("register.subtitle")}
          </p>
        </div>

        {placement ? (
          <div className="mb-5 rounded-xl border border-[#44BFE7]/40 bg-[#44BFE7]/10 px-4 py-3 text-[13.5px] leading-relaxed text-[#0A1628]">
            <p>
              {t("register.placementBanner", {
                level: placement.level,
                course: placement.course,
              })}
            </p>
            {placement.registrationId ? (
              <p className="mt-1 text-[12.5px] text-[#475569]">
                {t("register.placementRegistered")}
              </p>
            ) : null}
          </div>
        ) : placementError ? (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-600">
            {t("register.placementNotFound")}
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-[#E2E8F0] rounded-[20px] p-5 sm:p-7 md:p-9 shadow-sm"
        >
          <div className="mb-[26px]">
            <label className={labelClass}>
              {t("register.studyMode")} <span className={reqClass}>*</span>
            </label>
            <div className="grid grid-cols-3 gap-[10px] max-sm:grid-cols-2">
              {[
                { key: "online", value: "Online" },
                { key: "inPerson", value: "In Person" },
                { key: "both", value: "Both" },
              ].map(({ key, value }) => (
                <label key={key} className="relative block">
                  <input
                    type="radio"
                    name="studyMode"
                    value={value}
                    checked={form.studyMode === value}
                    onChange={() => handleRadioChange(value)}
                    className="absolute inset-0 w-full h-full m-0 opacity-0 cursor-pointer"
                  />
                  <span
                    className={`flex items-center justify-center border rounded-xl py-[13px] px-2 text-[14.5px] font-semibold text-center transition-all duration-150 select-none ${
                      form.studyMode === value
                        ? "border-[#44BFE7] bg-[rgba(68,191,231,0.08)] text-[#44BFE7] shadow-[0_0_0_3px_rgba(68,191,231,0.1)]"
                        : "border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#44BFE7]/30 hover:text-[#44BFE7]"
                    }`}
                  >
                    {t(`register.${key}`)}
                  </span>
                </label>
              ))}
            </div>
            {errors.studyMode && <p className={errClass}>{errors.studyMode}</p>}
          </div>

          <div className="mb-[26px]">
            <label className={labelClass} htmlFor="reg-fullName">
              {t("register.fullName")} <span className={reqClass}>*</span>
            </label>
            <input
              id="reg-fullName"
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder={t("register.fullNamePlaceholder")}
              className={inputClass("fullName")}
            />
            {errors.fullName && <p className={errClass}>{errors.fullName}</p>}
          </div>

          <div className="mb-[26px]">
            <label className={labelClass} htmlFor="reg-phone">
              {t("register.phoneLabel")} <span className={reqClass}>*</span>
            </label>
            <input
              id="reg-phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder={t("register.phonePlaceholder")}
              className={inputClass("phone")}
            />
            {errors.phone && <p className={errClass}>{errors.phone}</p>}
          </div>

          <div className="mb-[26px]">
            <label className={labelClass} htmlFor="reg-email">
              {t("register.email")}{" "}
              <span className={optClass}>{t("register.optional")}</span>
            </label>
            <input
              id="reg-email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t("register.emailPlaceholder")}
              className={inputClass("email")}
            />
            {errors.email && <p className={errClass}>{errors.email}</p>}
          </div>

          <div className="mb-[26px]">
            <label className={labelClass} htmlFor="reg-course">
              {t("register.course")} <span className={reqClass}>*</span>
            </label>
            <div className="relative">
              {selectArrow}
              <select
                id="reg-course"
                name="course"
                value={form.course}
                onChange={handleChange}
                className={`${inputClass("course")} pr-[38px] cursor-pointer`}
              >
                <option value="" disabled className="bg-white">
                  {t("register.coursePlaceholder")}
                </option>
                {categories.map((key) => (
                  <option key={key} value={key} className="bg-white">
                    {categoryLabels[key] || t(`register.trainingCategory.${key}`)}
                  </option>
                ))}
              </select>
            </div>
            {errors.course && <p className={errClass}>{errors.course}</p>}
          </div>

          {form.course && subCourses[form.course]?.length > 0 && (
            <div className="mb-[26px]">
              <label className={labelClass} htmlFor="reg-subCourse">
                {t("register.subCourse")} <span className={reqClass}>*</span>
              </label>
              <div className="relative">
                {selectArrow}
                <select
                  id="reg-subCourse"
                  name="subCourse"
                  value={form.subCourse}
                  onChange={handleChange}
                  className={`${inputClass("subCourse")} pr-[38px] cursor-pointer`}
                >
                  <option value="" disabled className="bg-white">
                    {t("register.subCoursePlaceholder")}
                  </option>
                  {subCourses[form.course].map((name) => (
                    <option key={name} value={name} className="bg-white">
                      {name}
                    </option>
                  ))}
                </select>
              </div>
              {errors.subCourse && (
                <p className={errClass}>{errors.subCourse}</p>
              )}
            </div>
          )}

          <div className="mb-[26px]">
            <label className={labelClass} htmlFor="reg-source">
              {t("register.hearAbout")} <span className={reqClass}>*</span>
            </label>
            <div className="relative">
              {selectArrow}
              <select
                id="reg-source"
                name="hearAbout"
                value={form.hearAbout}
                onChange={handleChange}
                className={`${inputClass("hearAbout")} pr-[38px] cursor-pointer`}
              >
                <option value="" disabled className="bg-white">
                  {t("register.hearAboutPlaceholder")}
                </option>
                {["friend", "socialMedia", "google", "teacher", "other"].map(
                  (key) => (
                    <option
                      key={key}
                      value={t(`register.${key}`)}
                      className="bg-white"
                    >
                      {t(`register.${key}`)}
                    </option>
                  ),
                )}
              </select>
            </div>
            {errors.hearAbout && <p className={errClass}>{errors.hearAbout}</p>}
          </div>

          <div className="mb-0">
            <label className={labelClass} htmlFor="reg-referral">
              {t("register.referrer")}{" "}
              <span className={optClass}>{t("register.optional")}</span>
            </label>
            <input
              id="reg-referral"
              type="text"
              name="referrer"
              value={form.referrer}
              onChange={handleChange}
              placeholder={t("register.referrerPlaceholder")}
              className={inputClass("referrer")}
            />
          </div>

          <div className="mt-[26px] mb-0">
            <label className={labelClass} htmlFor="reg-comments">
              {t("register.comments")}{" "}
              <span className={optClass}>{t("register.optional")}</span>
            </label>
            <textarea
              id="reg-comments"
              name="comments"
              value={form.comments}
              onChange={handleChange}
              placeholder={t("register.commentsPlaceholder")}
              rows={4}
              maxLength={1000}
              className={`${inputClass("comments")} resize-y leading-relaxed`}
            />
          </div>

          {submitError && (
            <p className="text-[12.5px] text-red-500 mt-[14px] text-center">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-[34px] bg-[#44BFE7] text-white border-none rounded-xl py-4 px-5 font-sans text-[15.5px] font-bold tracking-[0.01em] cursor-pointer flex items-center justify-center gap-2 transition-all duration-150 shadow-[0_12px_28px_-10px_rgba(68,191,231,0.55)] hover:bg-[#3baed4] hover:-translate-y-px active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Submitting..." : t("register.submit")}
            {!submitting && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            )}
          </button>
        </form>

        <p className="text-center text-[12.5px] text-[#94A3B8] mt-[18px]">
          {t("register.footnote")}
        </p>
      </div>

      {/* SUCCESS WINDOW */}
      {showSuccess && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0A1628]/60 backdrop-blur-sm" />
          <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-[#44BFE7]/10 border border-[#44BFE7]/20 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-[#44BFE7]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="text-2xl font-extrabold text-[#0A1628] mb-3">
              {t("register.success")}
            </h3>
            <p className="text-[#44BFE7] text-lg font-semibold">
              {t("register.successSub")}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
