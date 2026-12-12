export const UNIVERSITIES = [
  "University of Sri Jayewardenepura",
  "University of Colombo",
  "University of Moratuwa",
  "University of Kelaniya",
  "Other",
] as const;

export const YEARS_OF_STUDY = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Other",
] as const;

export const FOOD_PREFERENCES = ["Veg", "Non-Veg"] as const;

export type RegistrationInput = {
  fullName: string;
  nic: string;
  contactNumber: string;
  email: string;
  university: string;
  faculty: string;
  departmentOrDegree: string;
  yearOfStudy: string;
  studentId: string;
  foodPreference: string;
  /** Optional: empty when the delegate was not referred by an ambassador. */
  ambassadorCode: string;
};

export type RegistrationField = keyof RegistrationInput;
export type RegistrationErrors = Partial<Record<RegistrationField, string>>;

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeNic(value: unknown): string {
  return clean(value).replace(/\s+/g, "").toUpperCase();
}

export function normalizePhone(value: unknown): string {
  return clean(value).replace(/[\s()-]/g, "");
}

export function normalizeAmbassadorCode(value: unknown): string {
  return clean(value).replace(/[\s-]+/g, "").toUpperCase();
}

export function isValidAmbassadorCode(code: string): boolean {
  // Format only (RTL001 / IEEESB0001). The "Ambassadors" sheet tab decides which codes actually exist.
  return /^(?:RTL\d{3}|IEEESB\d{4})$/.test(code);
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254 || email.includes("..")) return false;
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(email)) {
    return false;
  }
  const tld = email.split(".").pop() || "";
  return tld.length >= 2;
}

export function isValidSriLankanNic(nic: string): boolean {
  // Old NIC: 9 digits + V/X (e.g. 793663352V); New NIC: 12 digits starting with 19 or 20 (e.g. 200436782650).
  return /^(?:\d{9}[VX]|(?:19|20)\d{10})$/.test(nic);
}

export function isValidPhone(phone: string): boolean {
  // Sri Lankan local (0771234567 / 0112345678), +94/94 (e.g. +94771234567), or E.164 international (+...).
  return /^(?:0[1-9]\d{8}|(?:\+?94)[1-9]\d{8}|\+[1-9]\d{7,14})$/.test(phone);
}

export function sanitizeRegistration(raw: Record<string, unknown>): RegistrationInput {
  return {
    fullName: clean(raw.fullName),
    nic: normalizeNic(raw.nic),
    contactNumber: clean(raw.contactNumber),
    email: clean(raw.email).toLowerCase(),
    university: clean(raw.university),
    faculty: clean(raw.faculty),
    departmentOrDegree: clean(raw.departmentOrDegree),
    yearOfStudy: clean(raw.yearOfStudy),
    studentId: clean(raw.studentId),
    foodPreference: clean(raw.foodPreference),
    ambassadorCode: normalizeAmbassadorCode(raw.ambassadorCode),
  };
}

export function validateRegistration(data: RegistrationInput): RegistrationErrors {
  const errors: RegistrationErrors = {};

  if (!data.fullName) {
    errors.fullName = "Enter your full name.";
  } else if (data.fullName.length > 150) {
    errors.fullName = "Full name must be under 150 characters.";
  }

  if (!data.nic) {
    errors.nic = "Enter your NIC number.";
  } else if (!isValidSriLankanNic(data.nic)) {
    errors.nic = "Enter a valid Sri Lankan NIC (e.g. 793663352V or 200212345678).";
  }

  const compactPhone = normalizePhone(data.contactNumber);
  if (!compactPhone) {
    errors.contactNumber = "Enter your contact number.";
  } else if (!isValidPhone(compactPhone)) {
    errors.contactNumber = "Enter a valid contact number (e.g. 077 123 4567 or +94 77 123 4567).";
  }

  if (!data.email) {
    errors.email = "Enter your email address.";
  } else if (!isValidEmail(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!data.university) {
    errors.university = "Select your university.";
  } else if (data.university.length > 150) {
    errors.university = "University name must be under 150 characters.";
  }

  if (!data.faculty) {
    errors.faculty = "Enter your faculty.";
  } else if (data.faculty.length > 150) {
    errors.faculty = "Faculty must be under 150 characters.";
  }

  if (!data.departmentOrDegree) {
    errors.departmentOrDegree = "Enter your department or degree.";
  } else if (data.departmentOrDegree.length > 150) {
    errors.departmentOrDegree = "Department or Degree must be under 150 characters.";
  }

  if (!data.yearOfStudy) {
    errors.yearOfStudy = "Select your year of study.";
  } else if (!(YEARS_OF_STUDY as readonly string[]).includes(data.yearOfStudy)) {
    errors.yearOfStudy = "Select a valid year of study.";
  }

  if (!data.studentId) {
    errors.studentId = "Enter your student ID number.";
  } else if (data.studentId.length > 60) {
    errors.studentId = "Student ID number must be under 60 characters.";
  }

  if (!data.foodPreference) {
    errors.foodPreference = "Select your food preference.";
  } else if (!(FOOD_PREFERENCES as readonly string[]).includes(data.foodPreference)) {
    errors.foodPreference = "Select Veg or Non-Veg.";
  }

  if (data.ambassadorCode && !isValidAmbassadorCode(data.ambassadorCode)) {
    errors.ambassadorCode = "Enter a valid ambassador code (e.g. RTL001 or IEEESB0001), or leave it blank.";
  }

  return errors;
}
