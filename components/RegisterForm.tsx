"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { WHATSAPP } from "@/lib/content";
import { toast } from "@/lib/fx";
import {
  FOOD_PREFERENCES,
  UNIVERSITIES,
  YEARS_OF_STUDY,
  sanitizeRegistration,
  validateRegistration,
} from "@/lib/validation";

function SelectField({
  id,
  labelId,
  value,
  placeholder,
  options,
  invalid,
  onChange,
}: {
  id: string;
  labelId: string;
  value: string;
  placeholder: string;
  options: readonly string[];
  invalid?: boolean;
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`reg-sel${open ? " open" : ""}`} ref={wrapRef}>
      <button
        id={id}
        type="button"
        className={`reg-sel-btn${!value ? " ph-txt" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-invalid={invalid}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{value || placeholder}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      {open && (
        <ul className="reg-sel-menu" role="listbox" aria-labelledby={labelId}>
          {options.map((opt) => (
            <li key={opt} role="option" aria-selected={value === opt}>
              <button
                type="button"
                className={value === opt ? "on" : undefined}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

type FormState = {
  fullName: string;
  nic: string;
  contactNumber: string;
  email: string;
  university: string;
  otherUniversity: string;
  faculty: string;
  departmentOrDegree: string;
  yearOfStudy: string;
  studentId: string;
  foodPreference: "" | "Veg" | "Non-Veg";
  ambassadorCode: string;
};

const INITIAL: FormState = {
  fullName: "",
  nic: "",
  contactNumber: "",
  email: "",
  university: "",
  otherUniversity: "",
  faculty: "",
  departmentOrDegree: "",
  yearOfStudy: "",
  studentId: "",
  foodPreference: "",
  ambassadorCode: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

export default function RegisterForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ firstName: string; email: string; emailSent: boolean } | null>(null);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    if (submitError) setSubmitError("");
  };

  const validate = (): { errors: Errors; payload: ReturnType<typeof sanitizeRegistration> } => {
    const resolvedUniversity =
      form.university === "Other" ? form.otherUniversity.trim() : form.university;
    const payload = sanitizeRegistration({
      ...form,
      university: resolvedUniversity,
    });
    const baseErrors = validateRegistration(payload);
    const next: Errors = { ...baseErrors };
    if (form.university === "Other" && !form.otherUniversity.trim()) {
      delete next.university;
      next.otherUniversity = "Enter your university name.";
    }
    return { errors: next, payload };
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { errors: nextErrors, payload } = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast("Please check the highlighted fields.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        firstName?: string;
        emailSent?: boolean;
      };

      if (!res.ok || !data.ok) {
        const msg = data.error || "Something went wrong. Please try again.";
        setSubmitError(msg);
        toast(msg);
        return;
      }

      const firstName = data.firstName || form.fullName.trim().split(/\s+/)[0] || "there";
      setDone({
        firstName,
        email: form.email.trim(),
        emailSent: data.emailSent ?? true,
      });
      toast("Registration confirmed!");
    } catch {
      const msg = "Network error. Please check your connection and try again.";
      setSubmitError(msg);
      toast(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="reg-card reg-done" role="status">
        <p className="label">
          <b>Confirmed</b>You&apos;re on the road
        </p>
        <h3>Welcome aboard, {done.firstName}!</h3>
        <p className="reg-done-copy">
          Your delegate registration for <b>Road to Legacy 3.0</b> has been saved.
          {done.emailSent
            ? ` We've sent a confirmation email to ${done.email} — check your inbox (and spam folder just in case).`
            : " Please join our official delegate WhatsApp group below for upcoming announcements."}
        </p>
        <div className="reg-done-actions">
          <a className="bt p" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            Join the WhatsApp group
            <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <Link className="bt g" href="/">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form className="reg-card" onSubmit={onSubmit} noValidate>
      <div className="reg-group">
        <p className="reg-group-title">
          <span>01</span>Personal details
        </p>

        <div className="reg-field">
          <label htmlFor="reg-fullName">
            Full name <abbr title="required">*</abbr>
          </label>
          <input
            id="reg-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Tharusha Jayasooriya"
            value={form.fullName}
            onChange={(e) => setField("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <p className="reg-err">{errors.fullName}</p>}
        </div>

        <div className="reg-row">
          <div className="reg-field">
            <label htmlFor="reg-nic">
              NIC <abbr title="required">*</abbr>
            </label>
            <input
              id="reg-nic"
              name="nic"
              type="text"
              placeholder="e.g. 200212345678"
              value={form.nic}
              onChange={(e) => setField("nic", e.target.value)}
              aria-invalid={Boolean(errors.nic)}
            />
            {errors.nic && <p className="reg-err">{errors.nic}</p>}
          </div>

          <div className="reg-field">
            <label htmlFor="reg-contactNumber">
              Contact Number <abbr title="required">*</abbr>
            </label>
            <input
              id="reg-contactNumber"
              name="contactNumber"
              type="tel"
              autoComplete="tel"
              placeholder="e.g. 077 123 4567"
              value={form.contactNumber}
              onChange={(e) => setField("contactNumber", e.target.value)}
              aria-invalid={Boolean(errors.contactNumber)}
            />
            {errors.contactNumber && <p className="reg-err">{errors.contactNumber}</p>}
          </div>
        </div>

        <div className="reg-field">
          <label htmlFor="reg-email">
            Email <abbr title="required">*</abbr>
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="reg-err">{errors.email}</p>}
        </div>
      </div>

      <div className="reg-group">
        <p className="reg-group-title">
          <span>02</span>Academic details
        </p>

        <div className="reg-field">
          <label id="lbl-university" htmlFor="reg-university">
            University <abbr title="required">*</abbr>
          </label>
          <SelectField
            id="reg-university"
            labelId="lbl-university"
            value={form.university}
            placeholder="Select your university"
            options={UNIVERSITIES}
            invalid={Boolean(errors.university)}
            onChange={(val) => setField("university", val)}
          />
          {errors.university && <p className="reg-err">{errors.university}</p>}
        </div>

        {form.university === "Other" && (
          <div className="reg-field">
            <label htmlFor="reg-otherUniversity">
              University name <abbr title="required">*</abbr>
            </label>
            <input
              id="reg-otherUniversity"
              name="otherUniversity"
              type="text"
              placeholder="Enter your university name"
              value={form.otherUniversity}
              onChange={(e) => setField("otherUniversity", e.target.value)}
              aria-invalid={Boolean(errors.otherUniversity)}
            />
            {errors.otherUniversity && <p className="reg-err">{errors.otherUniversity}</p>}
          </div>
        )}

        <div className="reg-field">
          <label htmlFor="reg-faculty">
            Faculty <abbr title="required">*</abbr>
          </label>
          <input
            id="reg-faculty"
            name="faculty"
            type="text"
            placeholder="e.g. Faculty of Applied Sciences"
            value={form.faculty}
            onChange={(e) => setField("faculty", e.target.value)}
            aria-invalid={Boolean(errors.faculty)}
          />
          {errors.faculty && <p className="reg-err">{errors.faculty}</p>}
        </div>

        <div className="reg-field">
          <label htmlFor="reg-departmentOrDegree">
            Department or Degree <abbr title="required">*</abbr>
          </label>
          <input
            id="reg-departmentOrDegree"
            name="departmentOrDegree"
            type="text"
            placeholder="e.g. BSc in Computer Science"
            value={form.departmentOrDegree}
            onChange={(e) => setField("departmentOrDegree", e.target.value)}
            aria-invalid={Boolean(errors.departmentOrDegree)}
          />
          {errors.departmentOrDegree && <p className="reg-err">{errors.departmentOrDegree}</p>}
        </div>

        <div className="reg-row">
          <div className="reg-field">
            <label id="lbl-yearOfStudy" htmlFor="reg-yearOfStudy">
              Year of study <abbr title="required">*</abbr>
            </label>
            <SelectField
              id="reg-yearOfStudy"
              labelId="lbl-yearOfStudy"
              value={form.yearOfStudy}
              placeholder="Select year"
              options={YEARS_OF_STUDY}
              invalid={Boolean(errors.yearOfStudy)}
              onChange={(val) => setField("yearOfStudy", val)}
            />
            {errors.yearOfStudy && <p className="reg-err">{errors.yearOfStudy}</p>}
          </div>

          <div className="reg-field">
            <label htmlFor="reg-studentId">
              Student ID number <abbr title="required">*</abbr>
            </label>
            <input
              id="reg-studentId"
              name="studentId"
              type="text"
              placeholder="e.g. AS2023001"
              value={form.studentId}
              onChange={(e) => setField("studentId", e.target.value)}
              aria-invalid={Boolean(errors.studentId)}
            />
            {errors.studentId && <p className="reg-err">{errors.studentId}</p>}
          </div>
        </div>
      </div>

      <div className="reg-group">
        <p className="reg-group-title">
          <span>03</span>Event preferences
        </p>

        <div className="reg-field">
          <span className="reg-lbl" id="reg-food-label">
            What is your food preference? <abbr title="required">*</abbr>
          </span>
          <div className="reg-seg" role="radiogroup" aria-labelledby="reg-food-label">
            {FOOD_PREFERENCES.map((opt) => (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={form.foodPreference === opt}
                className={form.foodPreference === opt ? "on" : undefined}
                onClick={() => setField("foodPreference", opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          {errors.foodPreference && <p className="reg-err">{errors.foodPreference}</p>}
        </div>

        <div className="reg-field">
          <label htmlFor="reg-ambassadorCode">Ambassador reference number (optional)</label>
          <input
            id="reg-ambassadorCode"
            name="ambassadorCode"
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="e.g. RTL001 or IEEESB0001"
            value={form.ambassadorCode}
            onChange={(e) => setField("ambassadorCode", e.target.value)}
            aria-invalid={Boolean(errors.ambassadorCode)}
          />
          {errors.ambassadorCode && <p className="reg-err">{errors.ambassadorCode}</p>}
        </div>
      </div>

      {submitError && (
        <div className="reg-banner-err" role="alert">
          {submitError}
        </div>
      )}

      <div className="reg-actions">
        <button type="submit" className="bt p" disabled={submitting}>
          {submitting ? "Submitting registration..." : "Complete registration"}
          {!submitting && (
            <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          )}
        </button>
        <p className="reg-note">A confirmation email will be sent to your inbox after registering.</p>
      </div>
    </form>
  );
}
