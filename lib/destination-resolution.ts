/**
 * Canonical destination-id resolution.
 *
 * The Trip Builder's hotel/restaurant/activity catalogs are keyed by a
 * small set of canonical ids (lib/kerala-locations.ts's KERALA_LOCATIONS,
 * lib/pilgrimage-destinations.ts's PILGRIMAGE_DESTINATIONS). Several
 * destination-selection paths (the Popular quick-picks and free-text
 * search in lib/geocoding.ts, reverse-geocoding a map tap) mint their own
 * ids — e.g. "popular-kochi" or a raw Nominatim place_id — for what is
 * often the exact same real place as one of those canonical entries. Left
 * unresolved, a traveller can select a destination successfully but see
 * no matching hotels/restaurants/activities, because the service catalogs
 * only ever recognize the canonical id.
 *
 * This module never mutates the existing catalogs and never invents a
 * match: a selected place that genuinely isn't one of the canonical
 * destinations (a legitimate custom destination) always keeps its
 * original id, so it correctly falls through to an honest "no inventory
 * here" empty state instead of being silently merged into something else.
 */

import { KERALA_LOCATIONS } from "./kerala-locations";
import { PILGRIMAGE_DESTINATIONS } from "./pilgrimage-destinations";

/** Known alternate names for a place already in one of the canonical
 *  catalogs below, keyed by the normalized alternate name. The real-world
 *  town is officially "Alappuzha" today; this app's Trip Builder catalog
 *  predates that and still keys everything under "Alleppey"/"alleppey"
 *  (preserved as-is — see AGENTS.md audit, do not rename). A free-text
 *  search or geocoded result named "Alappuzha" should still resolve to
 *  that same catalog entry rather than being treated as a different,
 *  uncovered place. */
const DESTINATION_NAME_ALIASES: Record<string, string> = {
  alappuzha: "alleppey",
};

const CANONICAL_DESTINATIONS = [...KERALA_LOCATIONS, ...PILGRIMAGE_DESTINATIONS];

/** Beyond this straight-line distance, a name match is treated as a
 *  coincidence (e.g. a same-named locality elsewhere) rather than the
 *  same real place, and the original id is kept untouched. 25km covers
 *  normal geocoding/catalog-point imprecision for a single town without
 *  risking a false merge between two different places. */
const MAX_MATCH_DISTANCE_KM = 25;

function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

/** Looks up a canonical catalog entry purely by name (alias-aware, no
 *  distance check) — used wherever a destination is being matched back to
 *  its catalog entry from a persisted display name alone, with no id or
 *  coordinates of its own to resolve (see lib/destination-api.ts's
 *  backend-hydration path, the only other place this app does this kind
 *  of name-based catalog matching).
 *
 *  Matches against each entry's `id` as well as its `name`: every
 *  PILGRIMAGE_DESTINATIONS entry's catalog `name` is a full descriptive
 *  label ("Guruvayur Krishna Temple"), not the bare place name a traveller
 *  actually searches for ("Guruvayur") — but its `id` already *is* that
 *  bare name (e.g. "guruvayur"), so checking `id` too is an exact match
 *  against an equally-canonical, deliberately-assigned field, not a fuzzy
 *  or substring guess. */
export function findCanonicalDestinationByName(name: string) {
  const normalizedName = normalizeName(name);
  const targetName = DESTINATION_NAME_ALIASES[normalizedName] ?? normalizedName;
  return CANONICAL_DESTINATIONS.find(
    (loc) => normalizeName(loc.name) === targetName || loc.id === targetName
  );
}

function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Resolves a freshly selected/geocoded place to this app's canonical
 *  destination id whenever it's confidently the same real place as a
 *  KERALA_LOCATIONS or PILGRIMAGE_DESTINATIONS entry under a different id
 *  or name (e.g. the "popular-kochi" quick-pick, or a search result named
 *  "Alappuzha"). Returns the place's own id unchanged — never a guess —
 *  when no canonical entry confidently matches, which is exactly the
 *  "legitimate custom destination" case this must preserve. */
export function resolveCanonicalDestinationId<T extends { id: string; name: string; lat: number; lng: number }>(
  place: T
): string {
  if (CANONICAL_DESTINATIONS.some((loc) => loc.id === place.id)) return place.id;

  const match = findCanonicalDestinationByName(place.name);
  if (!match) return place.id;
  if (!Number.isFinite(place.lat) || !Number.isFinite(place.lng)) return place.id;
  if (haversineKm(place, match) > MAX_MATCH_DISTANCE_KM) return place.id;

  return match.id;
}
