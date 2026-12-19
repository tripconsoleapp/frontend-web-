import type { Hotel } from "./mock-hotel-catalog";
import type { Restaurant } from "./mock-restaurant-catalog";
import type { TripThemeId } from "./trip-themes";

/**
 * Matches hotels and restaurants to the trip's theme (lib/trip-themes.ts)
 * by looking for theme words in their name, type, description and
 * amenities: an Ayurveda trip finds stays with an Ayurveda spa or yoga,
 * a wildlife trip finds jungle lodges, and so on. Rule-based, so every
 * match can say which words it matched.
 */

interface Cue {
  pattern: RegExp;
  label: string;
}

const cue = (pattern: string, label: string): Cue => ({ pattern: new RegExp(pattern, "i"), label });

const HOTEL_CUES: Record<TripThemeId, Cue[]> = {
  ayurveda: [cue("ayurved", "Ayurveda"), cue("\\bspa\\b", "Spa"), cue("wellness", "Wellness"), cue("\\byoga\\b", "Yoga"), cue("massage", "Massage"), cue("meditation", "Meditation")],
  wildlife: [cue("wildlife", "Wildlife"), cue("jungle", "Jungle"), cue("forest", "Forest"), cue("safari", "Safari"), cue("tree ?house", "Tree house"), cue("sanctuary", "Sanctuary")],
  backwaters: [cue("backwater", "Backwaters"), cue("houseboat", "Houseboat"), cue("\\blake", "Lakeside"), cue("canal", "Canals"), cue("vembanad", "Vembanad")],
  beaches: [cue("beach", "Beach"), cue("\\bsea\\b|seaside|sea[- ]?view|sea[- ]?facing", "Sea view"), cue("\\bocean", "Ocean"), cue("\\bcliff", "Cliff"), cue("coast", "Coast")],
  hills: [cue("\\btea\\b", "Tea estate"), cue("plantation", "Plantation"), cue("\\bhills?\\b|hill[- ]?(top|side|view)", "Hills"), cue("valley", "Valley view"), cue("\\bmist", "Mist"), cue("mountain", "Mountains")],
  adventure: [cue("\\btrek", "Treks"), cue("adventure", "Adventure"), cue("\\bcamp", "Camping"), cue("\\btent", "Tents"), cue("rafting", "Rafting"), cue("zip ?line", "Zipline")],
  heritage: [cue("heritage", "Heritage"), cue("palace", "Palace"), cue("colonial", "Colonial"), cue("tharavad|nalukettu", "Tharavad"), cue("mansion", "Mansion"), cue("\\bfort\\b", "Fort")],
  pilgrimage: [cue("temple", "Near temple"), cue("pilgrim", "Pilgrim-friendly"), cue("shrine", "Shrine"), cue("church|basilica", "Church"), cue("guruvayur|sabarimala", "Pilgrim town")],
  food: [cue("cooking class", "Cooking class"), cue("kerala (cuisine|meals|food)", "Kerala cuisine"), cue("seafood", "Seafood"), cue("in-house restaurant|multi-cuisine|dining", "Dining")],
};

const RESTAURANT_CUES: Record<TripThemeId, Cue[]> = {
  ayurveda: [cue("ayurved", "Ayurvedic food"), cue("pure veg|\\bvegetarian", "Vegetarian"), cue("\\bvegan", "Vegan"), cue("sadya", "Sadya"), cue("healthy|organic|millet", "Healthy"), cue("sattvic|satvik", "Sattvic")],
  wildlife: [cue("jungle", "Jungle"), cue("forest", "Forest"), cue("tribal", "Tribal cuisine"), cue("plantation", "Plantation")],
  backwaters: [cue("backwater", "Backwaters"), cue("\\blake", "Lakeside"), cue("toddy", "Toddy shop"), cue("karimeen|pearl spot", "Karimeen"), cue("houseboat", "Houseboat"), cue("canal", "Canals")],
  beaches: [cue("beach", "Beach"), cue("seafood", "Seafood"), cue("\\bsea\\b|seaside|sea[- ]?view", "Sea view"), cue("coastal", "Coastal"), cue("\\bcliff", "Cliff")],
  hills: [cue("\\btea\\b", "Tea"), cue("\\bhills?\\b|hill[- ]?(top|side|view)", "Hills"), cue("valley", "Valley view"), cue("plantation", "Plantation"), cue("view", "View")],
  adventure: [cue("\\btrek", "Trekkers' stop"), cue("\\bcamp", "Camp"), cue("adventure", "Adventure")],
  heritage: [cue("heritage", "Heritage"), cue("traditional", "Traditional"), cue("colonial", "Colonial"), cue("palace", "Palace"), cue("\\bfort\\b", "Fort"), cue("portuguese|dutch|syrian christian", "Heritage cuisine")],
  pilgrimage: [cue("pure veg|\\bvegetarian", "Vegetarian"), cue("temple", "Near temple"), cue("sadya", "Sadya"), cue("\\bjain", "Jain")],
  food: [cue("malabar", "Malabar"), cue("seafood", "Seafood"), cue("biryani", "Biryani"), cue("sadya", "Sadya"), cue("street food", "Street food"), cue("toddy", "Toddy shop"), cue("traditional", "Traditional"), cue("karimeen", "Karimeen")],
};

export interface ThemeMatch {
  score: number;
  /** What matched, e.g. ["Ayurveda", "Spa"], strongest first. */
  reasons: string[];
}

function matchText(text: string, cues: Cue[]): ThemeMatch {
  const reasons = cues.filter((c) => c.pattern.test(text)).map((c) => c.label);
  return { score: reasons.length, reasons };
}

export function hotelThemeMatch(hotel: Hotel, themeId: TripThemeId): ThemeMatch {
  const text = [hotel.name, hotel.propertyType, hotel.description, hotel.locationLabel, ...hotel.amenities, ...hotel.rooms.map((r) => r.name)].join(" · ");
  return matchText(text, HOTEL_CUES[themeId]);
}

export function restaurantThemeMatch(restaurant: Restaurant, themeId: TripThemeId): ThemeMatch {
  const dishes = restaurant.menu.flatMap((c) => c.items.map((i) => i.name));
  const text = [restaurant.name, restaurant.cuisine, restaurant.description, restaurant.locationLabel, restaurant.dietType === "veg" ? "pure veg" : "", ...restaurant.amenities, ...dishes].join(" · ");
  return matchText(text, RESTAURANT_CUES[themeId]);
}

/** Puts theme matches first (stronger first), keeping the given order
 *  within each group. */
export function themeFirst<T>(list: T[], match: (item: T) => ThemeMatch): T[] {
  return list
    .map((item, index) => ({ item, index, score: match(item).score }))
    .sort((a, b) => (b.score > 0 ? 1 : 0) - (a.score > 0 ? 1 : 0) || b.score - a.score || a.index - b.index)
    .map((x) => x.item);
}
