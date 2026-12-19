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
