export type Room = {
  name: string;
  image: string;
  summary: string;
  features: string[];
  from?: string;
  rates?: { label: string; price: string }[];
  note?: string;
};

const deluxeFeatures = ["King bed", "Air conditioning", "Mini fridge", "32\" TV", "Safety box", "Private bathroom", "24h Wi-Fi"];

export const guestHouseRooms: Room[] = [
  {
    name: "Deluxe Room",
    image: "/images/generated/gh-room.jpg",
    summary: "Bright, spacious room opening onto the garden, with its own open-air bathroom.",
    features: deluxeFeatures,
  },
];

export const surfCampRooms: Room[] = [
  {
    name: "Deluxe Room",
    image: "/images/generated/sc-room.jpg",
    summary: "Spacious room with a king bed, a short ride from the surf breaks.",
    features: deluxeFeatures,
    from: "IDR 300.000",
    rates: [
      { label: "Daily", price: "IDR 350.000 / night" },
      { label: "Weekly", price: "IDR 300.000 / night" },
      { label: "Monthly", price: "IDR 6.500.000 / month" },
    ],
    note: "Rates without breakfast. Monthly rate applies to a full month; shorter stays are charged weekly.",
  },
];

export const colivingRooms: Room[] = [
  {
    name: "Deluxe Room",
    image: "/images/generated/coliving-room.jpg",
    summary: "King bed, desk and a balcony looking over the pool.",
    features: deluxeFeatures,
    from: "IDR 350.000",
    rates: [
      { label: "Daily", price: "IDR 350.000 / night" },
      { label: "Weekly", price: "IDR 300.000 / night" },
      { label: "Monthly", price: "IDR 7.500.000 / month" },
    ],
    note: "Rates without breakfast. Stays under 30 days are charged weekly.",
  },
  {
    name: "Twin Room",
    image: "/images/generated/twin-room.jpg",
    summary: "Two single beds, a desk and the same pool-view balcony.",
    features: ["2 single beds", "Air conditioning", "Fridge", "Flat-screen TV", "Safety box", "Private bathroom", "Wi-Fi"],
    from: "IDR 350.000",
    rates: [
      { label: "Daily", price: "IDR 350.000 / night" },
      { label: "Weekly", price: "IDR 300.000 / night" },
      { label: "Monthly", price: "IDR 7.500.000 / month" },
    ],
    note: "Rates without breakfast. Stays under 30 days are charged weekly.",
  },
];

export const coworkingPerks = [
  { title: "Fast internet", text: "High-speed Wi-Fi at every desk.", icon: "wifi" },
  { title: "Open 24 hours", text: "Work early, late, or whenever the waves allow.", icon: "clock" },
  { title: "The view", text: "Rooftop desks over the rice fields and the ocean.", icon: "view" },
] as const;

export const coworkingFacilities = [
  "Fast Wi-Fi",
  "Comfortable chairs and desks",
  "Plenty of power sockets",
  "2 air-conditioned meeting rooms (8 people each)",
  "Pool and gym",
  "Communal kitchen and bathroom",
  "Meeting rooms free for in-house guests",
];

export const extras = [
  { item: "Scooter & bike rental", price: "80k / day · 450k / week · 850k / month" },
  { item: "Half-day tour", price: "from 400k" },
  { item: "Full-day tour (8 hours)", price: "from 800k" },
  { item: "Fast boat to Gili, Nusa Penida, Lembongan", price: "from 300k / person" },
  { item: "Airport pick-up or drop-off", price: "300k – 350k" },
  { item: "Pranava Yoga daily classes", price: "20% off for guests" },
];
