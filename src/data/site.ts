export const contact = {
  phone: "+62 8199 9095 888",
  phoneHref: "tel:+6281999095888",
  whatsapp: "https://wa.me/6281999095888",
  email: "info@matrabali.com",
  address: "Jl. Pantai Berawa Br Pelambingan No. 37, Tibubeneng, Kuta Utara, Canggu, Bali",
};

export type NavItem = { label: string; href: string; external?: boolean; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Guest House", href: "/guest-house" },
  {
    label: "Other Property",
    href: "/surf-camp",
    children: [
      { label: "Surf Camp", href: "/surf-camp" },
      { label: "Coliving & Coworking", href: "/coliving-and-coworking-space" },
      { label: "Apartment for Rent", href: "/apartment-for-rent" },
    ],
  },
  { label: "Pranava Yoga", href: "/pranava-yoga" },
  { label: "Coffee & Vegan", href: "https://nyomnyomcoffee.com/", external: true },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export type PropertyKey = "guest-house" | "surf-camp" | "coliving" | "yoga";

export const properties: {
  key: PropertyKey;
  name: string;
  short: string;
  href: string;
  image: string;
  blurb: string;
}[] = [
  {
    key: "guest-house",
    name: "Guest House",
    short: "Guest House",
    href: "/guest-house",
    image: "/images/generated/gh-room.jpg",
    blurb: "Quiet garden rooms in the heart of Canggu, run by our family.",
  },
  {
    key: "surf-camp",
    name: "Surf Camp",
    short: "Surf Camp",
    href: "/surf-camp",
    image: "/images/generated/sc-pool.jpg",
    blurb: "Family-run surf camp, minutes from Berawa and Echo Beach.",
  },
  {
    key: "coliving",
    name: "Coliving & Coworking",
    short: "Coliving",
    href: "/coliving-and-coworking-space",
    image: "/images/generated/coliving-room.jpg",
    blurb: "Pool-view rooms and a rooftop workspace open 24 hours.",
  },
  {
    key: "yoga",
    name: "Pranava Yoga",
    short: "Pranava Yoga",
    href: "/pranava-yoga",
    image: "/images/contents/pranava.jpg",
    blurb: "Daily classes with local teachers, next to the rice fields.",
  },
];

export const footerAddresses = [
  {
    title: "Guest House & Yoga",
    lines: ["Jl. Pantai Berawa Br Pelambingan No. 37"],
    phones: ["+62 8199 9095 888", "+62 361 8446486"],
  },
  {
    title: "Surf Camp",
    lines: ["Jl. Pantai Berawa, Perumahan Canggu Petiwi C.1, Tibubeneng, Kuta Utara"],
    phones: ["+62 8199 9095 888", "+62 361 8495919"],
  },
  {
    title: "Co-Living & Co-Working",
    lines: ["Br Pelambingan, Gg. Rambutan No. 1"],
    phones: ["+62 8199 9095 888", "+62 361 9068820"],
  },
];

export type MapLocation = { name: string; coords: string; address: string; phone: string };

export const maps = {
  guestHouse: {
    name: "Matra Bali Guest House",
    coords: "-8.656696373861363,115.14753341674805",
    address: "Jl. Pantai Berawa Br Pelambingan No. 37, Tibubeneng, Kuta Utara, Canggu, Bali",
    phone: "+62 361 8446486",
  },
  surfCamp: {
    name: "Matra Bali Surf Camp",
    coords: "-8.646806,115.144876",
    address: "Jl. Pantai Berawa, Perumahan Canggu Petiwi C.1, Tibubeneng, Kuta Utara, Canggu, Bali",
    phone: "+62 361 8495919",
  },
  coliving: {
    name: "Matra Coliving & Coworking",
    coords: "-8.656093,115.144723",
    address: "Br Pelambingan, Gg. Rambutan No. 1, Tibubeneng, Kuta Utara, Canggu, Bali",
    phone: "+62 361 9068820",
  },
  apartment: {
    name: "Matra Bali Apartment",
    coords: "-8.648982,115.149161",
    address: "Tibubeneng, Kuta Utara, Canggu, Bali",
    phone: "+62 8199 9095 888",
  },
} satisfies Record<string, MapLocation>;
