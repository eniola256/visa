// Which values the enquiry form's "service" dropdown accepts. Used to check ?service= and ?opportunity=
// in the address, so a wrong or made-up value never ends up selected.

import { opportunities } from "@/lib/opportunities";
import { serviceDetails } from "@/lib/service-details";

export const enquiryOptionValues: readonly string[] = [
  ...opportunities.map((o) => o.slug),
  ...serviceDetails.map((s) => s.slug),
  "other",
];

// Returns the value if it is a real option, otherwise "" (nothing preselected).
export function pickEnquiryOption(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value && enquiryOptionValues.includes(value) ? value : "";
}

// Human-readable name for a dropdown value (used in the email to the team).
export function enquiryOptionLabel(value: string): string {
  return (
    opportunities.find((o) => o.slug === value)?.title ??
    serviceDetails.find((s) => s.slug === value)?.title ??
    (value === "other" ? "Other" : value)
  );
}
