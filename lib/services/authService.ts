import type { Role, User } from "../types";

const storageKeys = {
  onboarded: "campusride:onboarded",
  session: "campusride:session",
  riderName: "campusride:riderName",
  riderPhone: "campusride:riderPhone"
};

export type SessionSnapshot = {
  onboarded: boolean;
  role: Role | null;
  riderName: string;
  riderPhone: string;
};

export function getStoredSession(): SessionSnapshot {
  if (typeof window === "undefined") {
    return { onboarded: false, role: null, riderName: "", riderPhone: "" };
  }

  const session = window.localStorage.getItem(storageKeys.session) as Role | null;
  return {
    onboarded: window.localStorage.getItem(storageKeys.onboarded) === "true",
    role: session,
    riderName: window.localStorage.getItem(storageKeys.riderName) ?? "",
    riderPhone: window.localStorage.getItem(storageKeys.riderPhone) ?? ""
  };
}

export function markOnboardingComplete() {
  window.localStorage.setItem(storageKeys.onboarded, "true");
}

export function signInWithPhone(name: string, phone: string, role: Role = "rider"): User {
  const cleanName = name.trim() || "Nana";
  const cleanPhone = phone.trim();

  window.localStorage.setItem(storageKeys.onboarded, "true");
  window.localStorage.setItem(storageKeys.session, role);
  window.localStorage.setItem(storageKeys.riderName, cleanName);
  window.localStorage.setItem(storageKeys.riderPhone, cleanPhone);

  return {
    id: `USR-${role.toUpperCase()}-LOCAL`,
    fullName: cleanName,
    phone: cleanPhone,
    role,
    university: "University of Ghana"
  };
}

export function updateStoredRiderPhone(phone: string) {
  window.localStorage.setItem(storageKeys.riderPhone, phone);
}
