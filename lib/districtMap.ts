import type { Business } from "./types";

export function isForestAveBusiness(b: Business): boolean {
  const text = [b.address, b.notes, b.description].filter(Boolean).join(" ").toLowerCase();
  if (!text) return false;
  return /\bforest\s+av(?:e|enue)?\b/i.test(text);
}

export function hasDistrictPin(b: Business): boolean {
  if (!isForestAveBusiness(b) || b.lat == null || b.lng == null) return false;
  // Guard against occasional bad geocode points far outside Staten Island.
  return b.lat >= 40.58 && b.lat <= 40.68 && b.lng >= -74.25 && b.lng <= -74.02;
}
