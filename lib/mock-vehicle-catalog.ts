/**
 * Mock transport catalog for the Vehicle selection flow.
 * Structured so the shape (type → listings, numeric capacity, price) maps
 * directly onto a future real fleet/inventory API — swap the arrays below
 * for a fetch and the flow's capacity math keeps working unchanged.
 */

export type VehicleSource = "private" | "ksrtc";

export interface VehicleType {
  id: string;
  name: string;
  capacityRange: string;
  idealFor: string;
  fromPrice: number;
  imageUrl: string;
  imageAlt: string;
}

export const VEHICLE_TYPES: VehicleType[] = [
  {
    id: "ac-sleeper-bus",
    name: "AC Sleeper Bus",
    capacityRange: "40–52 seats",
    idealFor: "Best for long-distance, large groups",
    fromPrice: 25000,
    imageUrl:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
    imageAlt: "AC sleeper coach on a highway",
  },
  {
    id: "non-ac-sleeper-bus",
    name: "Non-AC Sleeper Bus",
    capacityRange: "40–50 seats",
    idealFor: "Budget-friendly for large groups",
    fromPrice: 18000,
    imageUrl:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Non-AC sleeper bus",
  },
  {
    id: "mini-bus",
    name: "Mini Bus",
    capacityRange: "20–35 seats",
    idealFor: "Ideal for medium-sized groups",
    fromPrice: 15000,
    imageUrl:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Mini bus for group travel",
  },
  {
    id: "tempo-traveller",
    name: "Tempo Traveller",
    capacityRange: "12–17 seats",
    idealFor: "Ideal for small to mid-size groups",
    fromPrice: 8500,
    imageUrl:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Tempo traveller van",
  },
  {
    id: "car",
    name: "Car",
    capacityRange: "4–7 seats",
    idealFor: "Best for individuals or small families",
    fromPrice: 2800,
    imageUrl:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Car for small groups",
  },
  {
    id: "bus",
    name: "Bus",
    capacityRange: "30–45 seats",
    idealFor: "Day-use seater bus for large groups, no sleeper berths",
    fromPrice: 16500,
    imageUrl:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Seater bus for day group travel",
  },
  {
    id: "hatchback",
    name: "Hatchback",
    capacityRange: "4–5 seats",
    idealFor: "Most economical option for solo or duo travellers",
    fromPrice: 2200,
    imageUrl:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Compact hatchback car",
  },
  {
    id: "sedan",
    name: "Sedan",
    capacityRange: "4–5 seats",
    idealFor: "Comfortable option for small families or business travel",
    fromPrice: 3200,
    imageUrl:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Sedan car for comfortable travel",
  },
  {
    id: "suv",
    name: "SUV",
    capacityRange: "6–7 seats",
    idealFor: "Ideal for families with extra luggage",
    fromPrice: 4200,
    imageUrl:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "SUV for family travel",
  },
  {
    id: "muv",
    name: "MUV",
    capacityRange: "7–9 seats",
    idealFor: "Largest private option for bigger families or small groups",
    fromPrice: 5200,
    imageUrl:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=900&q=80",
    imageAlt: "MUV people-carrier van",
  },
];

export interface VehicleListing {
  id: string;
  typeId: string;
  operator: string;
  rating: number;
  trips: number;
  capacity: number;
  ac: boolean;
  price: number;
  source: VehicleSource;
  imageUrl: string;
  /** Destination id (see lib/kerala-locations.ts / lib/pilgrimage-destinations.ts)
   *  this vehicle is based out of. Optional — existing listings predate this
   *  field and have no pickup location recorded. */
  pickupLocation?: string;
}

export const VEHICLE_LISTINGS: VehicleListing[] = [
  // AC Sleeper Bus
  {
    id: "kt-ac-sleeper-52",
    typeId: "ac-sleeper-bus",
    operator: "Kerala Travels Pvt Ltd",
    rating: 4.8,
    trips: 127,
    capacity: 52,
    ac: true,
    price: 45000,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "ev-ac-sleeper-45",
    typeId: "ac-sleeper-bus",
    operator: "Everest Travel Solutions",
    rating: 4.4,
    trips: 64,
    capacity: 45,
    ac: true,
    price: 38000,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80",
  },
  // Non-AC Sleeper Bus
  {
    id: "gm-nonac-sleeper-50",
    typeId: "non-ac-sleeper-bus",
    operator: "Green Meadows Transport",
    rating: 4.1,
    trips: 38,
    capacity: 50,
    ac: false,
    price: 26400,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "ksrtc-nonac-sleeper-50",
    typeId: "non-ac-sleeper-bus",
    operator: "KSRTC",
    rating: 4.0,
    trips: 512,
    capacity: 50,
    ac: false,
    price: 21000,
    source: "ksrtc",
    imageUrl:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80",
  },
  // Mini Bus
  {
    id: "hk-minibus-35",
    typeId: "mini-bus",
    operator: "Highway Kings Travels",
    rating: 4.6,
    trips: 98,
    capacity: 35,
    ac: true,
    price: 32000,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "sc-minibus-24",
    typeId: "mini-bus",
    operator: "Southern Cross Coaches",
    rating: 4.4,
    trips: 56,
    capacity: 24,
    ac: false,
    price: 18000,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "gm-minibus-20",
    typeId: "mini-bus",
    operator: "Green Meadows Transport",
    rating: 4.1,
    trips: 38,
    capacity: 20,
    ac: false,
    price: 15000,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80",
  },
  // Tempo Traveller
  {
    id: "cl-tempo-17",
    typeId: "tempo-traveller",
    operator: "City Linkers",
    rating: 4.3,
    trips: 71,
    capacity: 17,
    ac: true,
    price: 19230,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "uc-tempo-13",
    typeId: "tempo-traveller",
    operator: "Urban Cruises",
    rating: 4.2,
    trips: 44,
    capacity: 13,
    ac: true,
    price: 14200,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80",
  },
  // Car
  {
    id: "kt-car-4",
    typeId: "car",
    operator: "Kerala Travels Pvt Ltd",
    rating: 4.6,
    trips: 127,
    capacity: 4,
    ac: true,
    price: 3500,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "cc-car-4",
    typeId: "car",
    operator: "City Cab Services",
    rating: 4.5,
    trips: 95,
    capacity: 4,
    ac: true,
    price: 2800,
    source: "private",
    imageUrl:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80",
  },
  // ---------- Car (expansion) ----------
  { id: "car-exp-01", typeId: "car", operator: "South Coast Taxis", rating: 4.3, trips: 120, capacity: 4, ac: true, price: 3200, source: "private", pickupLocation: "trivandrum", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-02", typeId: "car", operator: "Group Travel Kerala", rating: 4.4, trips: 140, capacity: 4, ac: true, price: 3400, source: "private", pickupLocation: "disc-kozhikode", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-03", typeId: "car", operator: "Malabar Motors", rating: 4.2, trips: 95, capacity: 4, ac: true, price: 3000, source: "private", pickupLocation: "disc-kollam", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-04", typeId: "car", operator: "Spice Coast Travels", rating: 4.5, trips: 160, capacity: 5, ac: true, price: 3600, source: "private", pickupLocation: "disc-kumarakom", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-05", typeId: "car", operator: "Backwater Cabs", rating: 4.4, trips: 88, capacity: 5, ac: true, price: 3700, source: "private", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-06", typeId: "car", operator: "Hilltop Cab Co.", rating: 4.6, trips: 210, capacity: 4, ac: true, price: 3800, source: "private", pickupLocation: "disc-palakkad", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-07", typeId: "car", operator: "North Malabar Tourist Cars", rating: 4.1, trips: 70, capacity: 4, ac: true, price: 3100, source: "private", pickupLocation: "disc-kannur", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-08", typeId: "car", operator: "Sunrise Group Travels", rating: 4.5, trips: 65, capacity: 4, ac: true, price: 3900, source: "private", pickupLocation: "disc-bekal", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "car-exp-09", typeId: "car", operator: "Kerala Pilgrim Cabs", rating: 4.3, trips: 150, capacity: 4, ac: true, price: 3300, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  // ---------- AC Sleeper Bus (expansion) ----------
  { id: "ac-sleeper-01", typeId: "ac-sleeper-bus", operator: "Malabar Motors", rating: 4.5, trips: 88, capacity: 48, ac: true, price: 36000, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-02", typeId: "ac-sleeper-bus", operator: "Spice Coast Travels", rating: 4.2, trips: 52, capacity: 40, ac: true, price: 31000, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-03", typeId: "ac-sleeper-bus", operator: "KSRTC", rating: 4.1, trips: 430, capacity: 50, ac: true, price: 28000, source: "ksrtc", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-04", typeId: "ac-sleeper-bus", operator: "Coastal Express Travels", rating: 4.6, trips: 120, capacity: 45, ac: true, price: 34000, source: "private", pickupLocation: "wayanad", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-05", typeId: "ac-sleeper-bus", operator: "Sunrise Group Travels", rating: 4.3, trips: 67, capacity: 52, ac: true, price: 40000, source: "private", pickupLocation: "kovalam", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-06", typeId: "ac-sleeper-bus", operator: "KSRTC", rating: 4.0, trips: 390, capacity: 48, ac: true, price: 27500, source: "ksrtc", pickupLocation: "disc-kozhikode", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-07", typeId: "ac-sleeper-bus", operator: "Blue Nilgiri Travels", rating: 4.7, trips: 140, capacity: 44, ac: true, price: 33000, source: "private", pickupLocation: "disc-kollam", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-08", typeId: "ac-sleeper-bus", operator: "Hilltop Cab Co.", rating: 4.4, trips: 58, capacity: 40, ac: true, price: 30000, source: "private", pickupLocation: "thekkady", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  { id: "ac-sleeper-09", typeId: "ac-sleeper-bus", operator: "Sabarimala Yatra Travels", rating: 4.5, trips: 210, capacity: 46, ac: true, price: 32000, source: "private", pickupLocation: "sabarimala", imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80" },
  // ---------- Non-AC Sleeper Bus (expansion) ----------
  { id: "nonac-sleeper-01", typeId: "non-ac-sleeper-bus", operator: "Green Meadows Transport", rating: 4.0, trips: 45, capacity: 44, ac: false, price: 19500, source: "private", pickupLocation: "disc-kumarakom", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-02", typeId: "non-ac-sleeper-bus", operator: "KSRTC", rating: 4.1, trips: 480, capacity: 50, ac: false, price: 20500, source: "ksrtc", pickupLocation: "guruvayur", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-03", typeId: "non-ac-sleeper-bus", operator: "Periyar Valley Travels", rating: 3.9, trips: 33, capacity: 42, ac: false, price: 18500, source: "private", pickupLocation: "erumeli", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-04", typeId: "non-ac-sleeper-bus", operator: "Southern Cross Coaches", rating: 4.2, trips: 71, capacity: 48, ac: false, price: 22000, source: "private", pickupLocation: "chottanikkara", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-05", typeId: "non-ac-sleeper-bus", operator: "KSRTC", rating: 4.0, trips: 510, capacity: 50, ac: false, price: 21000, source: "ksrtc", pickupLocation: "ambalapuzha", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-06", typeId: "non-ac-sleeper-bus", operator: "North Malabar Tourist Cars", rating: 4.3, trips: 60, capacity: 40, ac: false, price: 17500, source: "private", pickupLocation: "disc-kannur", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-07", typeId: "non-ac-sleeper-bus", operator: "Vembanad Transports", rating: 4.1, trips: 48, capacity: 46, ac: false, price: 19000, source: "private", pickupLocation: "disc-palakkad", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-08", typeId: "non-ac-sleeper-bus", operator: "Silver Line Tempo Services", rating: 3.8, trips: 25, capacity: 44, ac: false, price: 18000, source: "private", pickupLocation: "disc-nilambur", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "nonac-sleeper-09", typeId: "non-ac-sleeper-bus", operator: "Kerala Pilgrim Cabs", rating: 4.4, trips: 95, capacity: 50, ac: false, price: 23000, source: "private", pickupLocation: "disc-bekal", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  // ---------- Mini Bus (expansion) ----------
  { id: "minibus-01", typeId: "mini-bus", operator: "Highway Kings Travels", rating: 4.5, trips: 85, capacity: 30, ac: true, price: 17000, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-02", typeId: "mini-bus", operator: "Malabar Motors", rating: 4.2, trips: 41, capacity: 25, ac: true, price: 15500, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-03", typeId: "mini-bus", operator: "Spice Coast Travels", rating: 4.0, trips: 36, capacity: 22, ac: false, price: 13500, source: "private", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-04", typeId: "mini-bus", operator: "Coastal Express Travels", rating: 4.3, trips: 59, capacity: 32, ac: true, price: 18500, source: "private", pickupLocation: "wayanad", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-05", typeId: "mini-bus", operator: "KSRTC", rating: 4.0, trips: 300, capacity: 35, ac: false, price: 16000, source: "ksrtc", pickupLocation: "kovalam", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-06", typeId: "mini-bus", operator: "Blue Nilgiri Travels", rating: 4.4, trips: 70, capacity: 28, ac: true, price: 17500, source: "private", pickupLocation: "thekkady", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-07", typeId: "mini-bus", operator: "North Malabar Tourist Cars", rating: 4.1, trips: 44, capacity: 24, ac: true, price: 14500, source: "private", pickupLocation: "disc-kozhikode", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-08", typeId: "mini-bus", operator: "Sunrise Group Travels", rating: 4.2, trips: 52, capacity: 26, ac: true, price: 15800, source: "private", pickupLocation: "disc-kollam", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  { id: "minibus-09", typeId: "mini-bus", operator: "Periyar Valley Travels", rating: 3.9, trips: 30, capacity: 20, ac: false, price: 13000, source: "private", pickupLocation: "disc-kumarakom", imageUrl: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=700&q=80" },
  // ---------- Bus (new category) ----------
  { id: "bus-01", typeId: "bus", operator: "Southern Cross Coaches", rating: 4.1, trips: 64, capacity: 40, ac: false, price: 15500, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-02", typeId: "bus", operator: "Highway Kings Travels", rating: 4.3, trips: 77, capacity: 45, ac: true, price: 19500, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-03", typeId: "bus", operator: "KSRTC", rating: 4.0, trips: 520, capacity: 42, ac: false, price: 14500, source: "ksrtc", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-04", typeId: "bus", operator: "Vembanad Transports", rating: 4.2, trips: 38, capacity: 35, ac: false, price: 15000, source: "private", pickupLocation: "wayanad", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-05", typeId: "bus", operator: "Coastal Express Travels", rating: 4.4, trips: 90, capacity: 44, ac: true, price: 20000, source: "private", pickupLocation: "kovalam", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-06", typeId: "bus", operator: "KSRTC", rating: 4.1, trips: 460, capacity: 40, ac: false, price: 14000, source: "ksrtc", pickupLocation: "disc-palakkad", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-07", typeId: "bus", operator: "Malabar Motors", rating: 4.0, trips: 28, capacity: 38, ac: false, price: 15800, source: "private", pickupLocation: "disc-kannur", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-08", typeId: "bus", operator: "Sabarimala Yatra Travels", rating: 4.5, trips: 180, capacity: 45, ac: true, price: 19000, source: "private", pickupLocation: "erumeli", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  { id: "bus-09", typeId: "bus", operator: "Hilltop Cab Co.", rating: 4.2, trips: 50, capacity: 36, ac: false, price: 16500, source: "private", pickupLocation: "thekkady", imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80" },
  // ---------- Tempo Traveller (expansion) ----------
  { id: "tempo-01", typeId: "tempo-traveller", operator: "City Linkers", rating: 4.3, trips: 65, capacity: 15, ac: true, price: 13500, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-02", typeId: "tempo-traveller", operator: "Urban Cruises", rating: 4.1, trips: 48, capacity: 12, ac: true, price: 10500, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-03", typeId: "tempo-traveller", operator: "Group Travel Kerala", rating: 4.4, trips: 110, capacity: 17, ac: true, price: 15500, source: "private", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-04", typeId: "tempo-traveller", operator: "Western Ghats Travels", rating: 4.2, trips: 55, capacity: 13, ac: true, price: 11200, source: "private", pickupLocation: "wayanad", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-05", typeId: "tempo-traveller", operator: "Blue Nilgiri Travels", rating: 4.5, trips: 72, capacity: 16, ac: true, price: 14200, source: "private", pickupLocation: "kovalam", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-06", typeId: "tempo-traveller", operator: "North Malabar Tourist Cars", rating: 4.0, trips: 33, capacity: 12, ac: true, price: 10000, source: "private", pickupLocation: "disc-kozhikode", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-07", typeId: "tempo-traveller", operator: "Sunrise Group Travels", rating: 4.3, trips: 60, capacity: 14, ac: true, price: 12200, source: "private", pickupLocation: "disc-kannur", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-08", typeId: "tempo-traveller", operator: "Sabarimala Yatra Travels", rating: 4.6, trips: 150, capacity: 17, ac: true, price: 15800, source: "private", pickupLocation: "guruvayur", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "tempo-09", typeId: "tempo-traveller", operator: "Kerala Pilgrim Cabs", rating: 4.4, trips: 95, capacity: 15, ac: true, price: 13200, source: "private", pickupLocation: "chottanikkara", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  // ---------- MUV (new category) ----------
  { id: "muv-01", typeId: "muv", operator: "Kerala Drive Rentals", rating: 4.6, trips: 140, capacity: 7, ac: true, price: 4800, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-02", typeId: "muv", operator: "Western Ghats Travels", rating: 4.5, trips: 98, capacity: 8, ac: true, price: 5200, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-03", typeId: "muv", operator: "Backwater Cabs", rating: 4.4, trips: 76, capacity: 7, ac: true, price: 4600, source: "private", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-04", typeId: "muv", operator: "Prestige Chauffeurs", rating: 4.7, trips: 54, capacity: 9, ac: true, price: 6200, source: "private", pickupLocation: "wayanad", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-05", typeId: "muv", operator: "Hilltop Cab Co.", rating: 4.3, trips: 62, capacity: 7, ac: true, price: 4500, source: "private", pickupLocation: "thekkady", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-06", typeId: "muv", operator: "Coastal Express Travels", rating: 4.5, trips: 80, capacity: 8, ac: true, price: 5400, source: "private", pickupLocation: "kovalam", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-07", typeId: "muv", operator: "North Malabar Tourist Cars", rating: 4.2, trips: 40, capacity: 7, ac: true, price: 4400, source: "private", pickupLocation: "disc-bekal", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-08", typeId: "muv", operator: "Vembanad Transports", rating: 4.4, trips: 58, capacity: 9, ac: true, price: 5800, source: "private", pickupLocation: "disc-kumarakom", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  { id: "muv-09", typeId: "muv", operator: "Kerala Pilgrim Cabs", rating: 4.6, trips: 120, capacity: 8, ac: true, price: 5000, source: "private", pickupLocation: "sabarimala", imageUrl: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?auto=format&fit=crop&w=700&q=80" },
  // ---------- SUV (new category) ----------
  { id: "suv-01", typeId: "suv", operator: "Kerala Drive Rentals", rating: 4.6, trips: 180, capacity: 6, ac: true, price: 3800, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-02", typeId: "suv", operator: "Western Ghats Travels", rating: 4.7, trips: 200, capacity: 7, ac: true, price: 4200, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-03", typeId: "suv", operator: "Backwater Cabs", rating: 4.5, trips: 95, capacity: 6, ac: true, price: 3600, source: "private", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-04", typeId: "suv", operator: "City Cab Services", rating: 4.4, trips: 150, capacity: 7, ac: true, price: 4000, source: "private", pickupLocation: "wayanad", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-05", typeId: "suv", operator: "Prestige Chauffeurs", rating: 4.8, trips: 88, capacity: 6, ac: true, price: 4500, source: "private", pickupLocation: "kovalam", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-06", typeId: "suv", operator: "Hilltop Cab Co.", rating: 4.3, trips: 60, capacity: 7, ac: true, price: 3900, source: "private", pickupLocation: "thekkady", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-07", typeId: "suv", operator: "Spice Coast Travels", rating: 4.2, trips: 45, capacity: 6, ac: true, price: 3500, source: "private", pickupLocation: "disc-kozhikode", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-08", typeId: "suv", operator: "Malabar Motors", rating: 4.4, trips: 70, capacity: 7, ac: true, price: 4100, source: "private", pickupLocation: "disc-kannur", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  { id: "suv-09", typeId: "suv", operator: "Silver Line Tempo Services", rating: 4.1, trips: 38, capacity: 6, ac: true, price: 3700, source: "private", pickupLocation: "disc-nilambur", imageUrl: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=700&q=80" },
  // ---------- Sedan (new category) ----------
  { id: "sedan-01", typeId: "sedan", operator: "Kerala Drive Rentals", rating: 4.5, trips: 220, capacity: 4, ac: true, price: 3000, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-02", typeId: "sedan", operator: "City Cab Services", rating: 4.6, trips: 310, capacity: 5, ac: true, price: 3300, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-03", typeId: "sedan", operator: "Backwater Cabs", rating: 4.4, trips: 130, capacity: 4, ac: true, price: 2900, source: "private", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-04", typeId: "sedan", operator: "Spice Coast Travels", rating: 4.3, trips: 90, capacity: 5, ac: true, price: 3100, source: "private", pickupLocation: "kovalam", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-05", typeId: "sedan", operator: "Prestige Chauffeurs", rating: 4.8, trips: 65, capacity: 4, ac: true, price: 3600, source: "private", pickupLocation: "thekkady", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-06", typeId: "sedan", operator: "Malabar Motors", rating: 4.2, trips: 55, capacity: 5, ac: true, price: 2950, source: "private", pickupLocation: "disc-kozhikode", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-07", typeId: "sedan", operator: "Silver Line Tempo Services", rating: 4.1, trips: 40, capacity: 4, ac: true, price: 2800, source: "private", pickupLocation: "disc-palakkad", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-08", typeId: "sedan", operator: "Western Ghats Travels", rating: 4.5, trips: 100, capacity: 5, ac: true, price: 3200, source: "private", pickupLocation: "disc-kollam", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  { id: "sedan-09", typeId: "sedan", operator: "Kerala Pilgrim Cabs", rating: 4.3, trips: 75, capacity: 4, ac: true, price: 3000, source: "private", pickupLocation: "ambalapuzha", imageUrl: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80" },
  // ---------- Hatchback (new category) ----------
  { id: "hatchback-01", typeId: "hatchback", operator: "City Cab Services", rating: 4.5, trips: 400, capacity: 4, ac: true, price: 2000, source: "private", pickupLocation: "kochi", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-02", typeId: "hatchback", operator: "Backwater Cabs", rating: 4.3, trips: 180, capacity: 5, ac: true, price: 2200, source: "private", pickupLocation: "alleppey", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-03", typeId: "hatchback", operator: "Kerala Drive Rentals", rating: 4.6, trips: 260, capacity: 4, ac: true, price: 2100, source: "private", pickupLocation: "munnar", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-04", typeId: "hatchback", operator: "Spice Coast Travels", rating: 4.2, trips: 95, capacity: 4, ac: false, price: 1800, source: "private", pickupLocation: "wayanad", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-05", typeId: "hatchback", operator: "Silver Line Tempo Services", rating: 4.1, trips: 60, capacity: 5, ac: true, price: 2000, source: "private", pickupLocation: "disc-kozhikode", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-06", typeId: "hatchback", operator: "Malabar Motors", rating: 4.4, trips: 110, capacity: 4, ac: true, price: 2150, source: "private", pickupLocation: "disc-kannur", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-07", typeId: "hatchback", operator: "Western Ghats Travels", rating: 4.0, trips: 70, capacity: 4, ac: false, price: 1900, source: "private", pickupLocation: "disc-bekal", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-08", typeId: "hatchback", operator: "Urban Cruises", rating: 4.3, trips: 85, capacity: 5, ac: true, price: 2250, source: "private", pickupLocation: "disc-nilambur", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
  { id: "hatchback-09", typeId: "hatchback", operator: "Kerala Pilgrim Cabs", rating: 4.2, trips: 65, capacity: 4, ac: true, price: 2050, source: "private", pickupLocation: "guruvayur", imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80" },
];

export function getVehicleType(id: string) {
  return VEHICLE_TYPES.find((t) => t.id === id);
}

export function getVehicleListing(id: string) {
  return VEHICLE_LISTINGS.find((v) => v.id === id);
}
