import type { ComplaintInput, FormErrors } from "../types";

type Values = ComplaintInput & { agree: boolean };

export function validateField(name: keyof Values, v: Values): string {
  switch (name) {
    case "name": return v.name.trim().length >= 3 ? "" : "Please enter your full name (at least 3 characters).";
    case "contact": return /^09\d{9}$/.test(v.contact.trim()) ? "" : "Use an 11-digit PH mobile number starting with 09.";
    case "email": return v.email.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()) ? "" : "Enter a valid email address.";
    case "routeId": return v.routeId ? "" : "Please select the route.";
    case "plate": return /^[A-Za-z]{2,3}\s?\d{3,4}$/.test(v.plate.trim()) ? "" : "Enter a plate/body no. like ABC 1234.";
    case "type": return v.type ? "" : "Please choose a complaint type.";
    case "date":
      if (!v.date) return "Please pick the incident date.";
      return new Date(v.date) <= new Date() ? "" : "Date cannot be in the future.";
    case "details": return v.details.trim().length >= 20 ? "" : "Describe what happened (at least 20 characters).";
    case "agree": return v.agree ? "" : "You must confirm the information is true.";
  }
  return "";
}

export function validateComplaint(v: Values): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(v) as (keyof Values)[]).forEach((k) => {
    const msg = validateField(k, v);
    if (msg) errors[k] = msg;
  });
  return errors;
}
