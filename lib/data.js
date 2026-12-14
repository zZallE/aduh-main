const img = (seed, width = 600, height = 400) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}`;

export const VILLAGES = [
  { id: "v1", name: "Desa Sembalun", area: "Lombok Timur", dist: "12 km", img: img("sembalun", 500, 650) },
  { id: "v2", name: "Desa Pentingsari", area: "Sleman, DIY", dist: "28 km", img: img("pentingsari", 500, 650) },
  { id: "v3", name: "Desa Penglipuran", area: "Bangli, Bali", dist: "41 km", img: img("penglipuran", 500, 650) },
];

export const FEED = [
  {
    id: "h1",
    name: "Homestay Pak Rahmat",
    cat: "Homestay",
    area: "Lombok Timur",
    villageId: "v1",
    price: "Rp 180.000/malam",
    tags: ["View Sawah", "Sarapan Lokal"],
    verified: true,
    img: img("sawah1"),
  },
  {
    id: "u1",
    name: "Tenun Ibu Wayan",
    cat: "UMKM",
    area: "Bangli, Bali",
    villageId: "v3",
    price: "Mulai Rp 85.000",
    tags: ["Kerajinan Tangan", "Pewarna Alami"],
    verified: true,
    img: img("tenun3"),
  },
  {
    id: "g1",
    name: "Guide Made - Trek Sawah",
    cat: "Guide",
    area: "Bali",
    villageId: "v3",
    price: "Rp 150.000/trip",
    tags: ["Trek 3 Jam", "Bahasa Inggris"],
    verified: false,
    img: img("guide2"),
  },
  {
    id: "u2",
    name: "Warung Nasi Liwet Bu Entin",
    cat: "UMKM",
    area: "Bogor, Jawa Barat",
    villageId: null,
    price: "Rp 25.000/porsi",
    tags: ["Kuliner Khas Sunda"],
    verified: true,
    img: img("liwet5"),
  },
];

export const places = FEED.map((place) => ({
  id: place.id,
  name: place.name,
  category: place.cat,
  village: VILLAGES.find((village) => village.id === place.villageId)?.name || place.area,
  price: place.price,
  rating: 4.8,
  image: place.img,
}));

export const getPlace = (id) => FEED.find((place) => place.id === id);
export const getVillage = (id) => VILLAGES.find((village) => village.id === id);
export const getSavedPlaces = () =>
  typeof window === "undefined" ? [] : JSON.parse(localStorage.getItem("savedPlaces") || "[]");
export const toggleSavedPlace = (place) => {
  const savedPlaces = getSavedPlaces();
  const wasSaved = savedPlaces.some((item) => item.id === place.id);
  const next = wasSaved
    ? savedPlaces.filter((item) => item.id !== place.id)
    : [...savedPlaces, place];

  localStorage.setItem("savedPlaces", JSON.stringify(next));
  return { saved: !wasSaved, places: next };
};
export const maskIdentity = (value) => {
  const identity = String(value || "");
  return `${"•".repeat(Math.max(0, identity.length - 4))}${identity.slice(-4)}`;
};
// This client-side marker supports the demo flow only; it is not production authentication.
export const isLoggedIn = () =>
  typeof window !== "undefined" && Boolean(localStorage.getItem("desa:auth"));
export const createLoginUrl = (nextPath = "/") =>
  `/login?next=${encodeURIComponent(nextPath)}`;
export const safeInternalPath = (value) =>
  typeof value === "string" &&
  value.startsWith("/") &&
  !value.startsWith("//") &&
  !value.startsWith("/\\")
    ? value
    : "/";
export const getRole = () => {
  if (typeof window === "undefined") return "user";
  const role = localStorage.getItem("desa:role") || "user";
  return ["user", "mitra", "operator", "admin"].includes(role) ? role : "user";
};
export const login = (name = "Sahabat Desa", role = "user") => {
  localStorage.setItem("desa:auth", name);
  localStorage.setItem("desa:role", role);
};
export const logout = () => {
  localStorage.removeItem("desa:auth");
  localStorage.removeItem("desa:role");
  localStorage.removeItem("desa:profile");
  localStorage.removeItem("desa:passengers");
  localStorage.removeItem("desa:lastBooking");
  localStorage.removeItem("desa:demoRequests");
  localStorage.removeItem("desa:partnerApplication");
  localStorage.removeItem("savedPlaces");
};
