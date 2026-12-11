export interface KeralaLocation {
  id: string;
  name: string;
  /** District/state label shown as a subtitle, e.g. "Idukki, Kerala". */
  district: string;
  /** Legacy 400x600 coordinate space used by the flat illustrated map. */
  x: number;
  y: number;
  /** Real-world coordinates, used by the Leaflet map. */
  lat: number;
  lng: number;
}

export const KERALA_LOCATIONS: KeralaLocation[] = [
  { id: "kochi", name: "Kochi", district: "Ernakulam, Kerala", x: 150, y: 220, lat: 9.9312, lng: 76.2673 },
  { id: "munnar", name: "Munnar", district: "Idukki, Kerala", x: 260, y: 260, lat: 10.0889, lng: 77.0595 },
  {
    id: "alleppey",
    name: "Alleppey",
    district: "Alappuzha, Kerala",
    x: 140,
    y: 330,
    lat: 9.4981,
    lng: 76.3388,
  },
  {
    id: "thekkady",
    name: "Thekkady",
    district: "Idukki, Kerala",
    x: 235,
    y: 390,
    lat: 9.6047,
    lng: 77.1683,
  },
  { id: "wayanad", name: "Wayanad", district: "Wayanad, Kerala", x: 270, y: 90, lat: 11.6854, lng: 76.132 },
  { id: "kovalam", name: "Kovalam", district: "Thiruvananthapuram, Kerala", x: 120, y: 540, lat: 8.4004, lng: 76.9784 },
  // The 7 entries below extend coverage to every remaining Kerala district.
  // Each reuses the exact id lib/discovery-data.ts already assigns that same
  // place (its "disc-" ids) and the same verified lat/lng, so a destination
  // added via Discovery Engine and one resolved via manual search/inventory
  // converge on one id — never a second, parallel identity for the same
  // place. x/y are unused by any current UI (only the pilgrimage shrine map
  // reads x/y, from a separate type) — kept only for shape consistency.
  { id: "disc-kollam", name: "Kollam", district: "Kollam, Kerala", x: 110, y: 480, lat: 8.8851, lng: 76.5914 },
  { id: "disc-kumarakom", name: "Kumarakom", district: "Kottayam, Kerala", x: 150, y: 320, lat: 9.6177, lng: 76.4303 },
  { id: "disc-palakkad", name: "Palakkad", district: "Palakkad, Kerala", x: 230, y: 180, lat: 10.775, lng: 76.6511 },
  { id: "disc-nilambur", name: "Nilambur", district: "Malappuram, Kerala", x: 240, y: 140, lat: 11.27694, lng: 76.22583 },
  { id: "disc-kozhikode", name: "Kozhikode", district: "Kozhikode, Kerala", x: 180, y: 140, lat: 11.2588, lng: 75.7804 },
  { id: "disc-kannur", name: "Kannur", district: "Kannur, Kerala", x: 150, y: 80, lat: 11.8745, lng: 75.3704 },
  { id: "disc-bekal", name: "Bekal", district: "Kasaragod, Kerala", x: 120, y: 30, lat: 12.3914, lng: 75.0329 },
  // Thiruvananthapuram (the capital city) and Thrissur (the cultural
  // capital) are distinct places from Kovalam and Guruvayur respectively —
  // both already have their own canonical entries above and must stay
  // separate. These two give the city centers their own identity so the
  // "Thiruvananthapuram"/"Thrissur" Popular quick-picks in lib/geocoding.ts
  // (POPULAR_PLACES) resolve to a real canonical destination by name via
  // lib/destination-resolution.ts, instead of keeping their "popular-*" id
  // and finding zero inventory under it. "disc-thrissur" reuses the exact
  // id and coordinates lib/discovery-data.ts already assigns that city, for
  // the same convergent-id reason as the entries above; no equivalent
  // Discovery Engine entry exists yet for Thiruvananthapuram city itself
  // (only Kovalam/Varkala, both already separate places), so this mints a
  // new id rather than reusing one. Neither city has any hotel/restaurant/
  // activity inventory yet — this intentionally does not invent any; both
  // continue to show an honest "no inventory here" state until real
  // inventory is added under these ids.
  { id: "disc-thiruvananthapuram", name: "Thiruvananthapuram", district: "Thiruvananthapuram, Kerala", x: 130, y: 520, lat: 8.5241, lng: 76.9366 },
  { id: "disc-thrissur", name: "Thrissur", district: "Thrissur, Kerala", x: 210, y: 150, lat: 10.5276, lng: 76.2144 },
];

export function getKeralaLocation(id: string) {
  return KERALA_LOCATIONS.find((location) => location.id === id);
}

const AVG_SPEED_KMH = 38;
/** Straight-line distance underestimates Kerala's winding hill roads. */
const ROAD_FACTOR = 1.35;

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function distanceBetween(a: KeralaLocation, b: KeralaLocation) {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  const straightLineKm = 2 * R * Math.asin(Math.sqrt(h));
  return Math.round(straightLineKm * ROAD_FACTOR);
}

export function formatDuration(hours: number) {
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function driveHoursBetween(a: KeralaLocation, b: KeralaLocation) {
  return distanceBetween(a, b) / AVG_SPEED_KMH;
}

export function driveTimeBetween(a: KeralaLocation, b: KeralaLocation) {
  return formatDuration(driveHoursBetween(a, b));
}

/** Quadratic-bezier interpolation so a multi-stop route reads as a gentle curve, not straight segments. */
export function buildCurvedRoutePath(
  stops: KeralaLocation[],
  curvature = 0.12
): [number, number][] {
  if (stops.length < 2) return stops.map((s) => [s.lat, s.lng]);

  const path: [number, number][] = [];
  const steps = 24;

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    const midLat = (a.lat + b.lat) / 2;
    const midLng = (a.lng + b.lng) / 2;
    const dLat = b.lat - a.lat;
    const dLng = b.lng - a.lng;
    const controlLat = midLat - dLng * curvature;
    const controlLng = midLng + dLat * curvature;

    const start = i === 0 ? 0 : 1;
    for (let s = start; s <= steps; s++) {
      const t = s / steps;
      const lat =
        (1 - t) ** 2 * a.lat + 2 * (1 - t) * t * controlLat + t ** 2 * b.lat;
      const lng =
        (1 - t) ** 2 * a.lng + 2 * (1 - t) * t * controlLng + t ** 2 * b.lng;
      path.push([lat, lng]);
    }
  }

  return path;
}
