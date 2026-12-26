"use client";

import { createBrowserStore } from "./admin/browser-store";
import { TripTheme, TripThemeId, getTripTheme } from "./trip-themes";

/** The theme chosen for the trip being planned, kept with the rest of the
 *  trip draft in sessionStorage (resetTripDraft clears it). */
const themeStore = createBrowserStore<{ id: TripThemeId | null }>({
  key: "tripconsole:trip-theme",
  storage: "session",
  fallback: { id: null },
});

export function useSelectedTripTheme(): TripTheme | null {
  return getTripTheme(themeStore.useValue().id);
}

export function getSelectedTripTheme(): TripTheme | null {
  return getTripTheme(themeStore.get().id);
}

export function setSelectedTripTheme(id: TripThemeId | null) {
  themeStore.set(id ? { id } : null);
}

/** Set when the trip was started from a theme on /trips/new, so the
 *  destinations step opens the theme planner on its own, once. */
const AUTO_PLAN_KEY = "tripconsole:theme-autoplan";

export function requestThemeAutoPlan() {
  try {
    sessionStorage.setItem(AUTO_PLAN_KEY, "1");
  } catch {}
}

/** Whether requestThemeAutoPlan() is still waiting to be used. */
export function hasThemeAutoPlan(): boolean {
  try {
    return sessionStorage.getItem(AUTO_PLAN_KEY) === "1";
  } catch {
    return false;
  }
}

export function clearThemeAutoPlan() {
  try {
    sessionStorage.removeItem(AUTO_PLAN_KEY);
  } catch {}
}
