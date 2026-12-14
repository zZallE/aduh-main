export default function manifest() {
  return {
    name: "Samasta AI",
    short_name: "Samasta AI",
    description: "Orkestrasi desa wisata untuk perjalanan yang lebih bermakna.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FAF8F5",
    theme_color: "#163042",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
    ],
  };
}
