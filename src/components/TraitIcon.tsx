import type { TagId } from "@/lib/types";

const COLOR_BY_TAG: Record<TagId, string> = {
  native: "text-rose-600",
  endemic: "text-amber-600",
  threatened: "text-red-600",
  medicinal: "text-rose-600",
  edible: "text-orange-600",
  ornamental: "text-rose-500",
  fragrant: "text-pink-600",
  wildlife: "text-rose-600",
  invasive: "text-red-700",
  timber: "text-emerald-700",
  mangrove: "text-emerald-600",
  coastal: "text-teal-600",
  wetland: "text-sky-600",
  "street-tree": "text-emerald-600",
  "full-sun": "text-amber-500",
  "partial-shade": "text-amber-600",
  "moderate-water": "text-orange-500",
  "water-loving": "text-cyan-600",
  "drought-tolerant": "text-orange-600",
};

export function TraitIcon({ id, className = "h-10 w-10" }: { id: TagId; className?: string }) {
  const color = COLOR_BY_TAG[id];
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${color} ${className}`}
      aria-hidden
    >
      {renderGlyph(id)}
    </svg>
  );
}

function renderGlyph(id: TagId) {
  switch (id) {
    case "native":
      return (
        <>
          {/* Stylized S-shaped Vietnam outline + VN */}
          <path d="M21 6c4 0 8 2 9 6 1 3-3 5-3 9 0 4 6 7 6 12 0 5-4 9-9 9-2 0-4-1-5-3 2-3 4-5 3-9-1-3-5-5-5-9 0-4 2-7 1-10-1-2 1-5 3-5z" />
          <text x="19" y="28" fill="currentColor" stroke="none" fontSize="9" fontWeight="700" fontFamily="sans-serif">
            VN
          </text>
        </>
      );
    case "endemic":
      return (
        <>
          <path d="M24 6l5.2 10.6 11.7 1.7-8.4 8.2 2 11.6L24 32.6 13.5 38.1l2-11.6-8.4-8.2 11.7-1.7z" />
          <circle cx="24" cy="24" r="3.5" />
        </>
      );
    case "threatened":
      return (
        <>
          <path d="M24 6l14 6v11c0 9.5-6 15.8-14 19-8-3.2-14-9.5-14-19V12l14-6z" />
          <path d="M24 16v10" />
          <circle cx="24" cy="32" r="1.2" fill="currentColor" />
        </>
      );
    case "medicinal":
      return (
        <>
          <path d="M10 22h28l-3 12c-1 4-5 7-11 7s-10-3-11-7l-3-12z" />
          <path d="M29 22l7-11" />
          <path d="M24 27v8M20 31h8" />
          <path d="M14 22c0-6 4-10 9-11 0 5-2 9-6 11" />
        </>
      );
    case "edible":
      return (
        <>
          <path d="M14 9v11c0 3 2 5 4 5v14M14 9v8M18 9v8M22 9v11c0 3-2 5-4 5" />
          <path d="M32 9c-4 3-6 7-6 12 0 4 2 7 6 8v10M32 9v20" />
        </>
      );
    case "ornamental":
      return (
        <>
          {/* Stylized ornamental leaf */}
          <path d="M24 8c8 4 13 11 13 20 0 6-5 11-13 11S11 34 11 28c0-9 5-16 13-20z" />
          <path d="M24 14v28" />
          <path d="M24 22l7-4M24 28l8-4M24 22l-7-4M24 28l-8-4" />
        </>
      );
    case "fragrant":
      return (
        <>
          <path d="M24 24c-4-4-10-4-10 2 0 4 4 7 10 9 6-2 10-5 10-9 0-6-6-6-10-2z" />
          <path d="M24 35v7" />
          <path d="M16 17c-2-3 0-6 2-8M24 15c-2-3 0-6 2-8M32 17c-2-3 0-6 2-8" />
        </>
      );
    case "wildlife":
      return (
        <>
          {/* Bird / pollinator wing silhouette */}
          <path d="M9 17c7 0 12 4 15 9 3-7 8-12 15-12-2 6-5 10-9 12 4 1 7 0 9-1-3 6-9 10-16 10-6 0-11-3-14-8l5-2c-3-2-5-5-5-8z" />
          <circle cx="33" cy="20" r="1.2" fill="currentColor" />
        </>
      );
    case "invasive":
      return (
        <>
          <path d="M24 8L6 39h36L24 8z" />
          <path d="M24 19v9" />
          <circle cx="24" cy="33" r="1.2" fill="currentColor" />
        </>
      );
    case "timber":
      return (
        <>
          <path d="M24 7l-10 13h6l-7 10h22l-7-10h6L24 7z" />
          <path d="M21 30v11M27 30v11M17 41h14" />
        </>
      );
    case "mangrove":
      return (
        <>
          <path d="M24 18c-7 0-11-4-11-9 4 0 8 2 11 5 3-3 7-5 11-5 0 5-4 9-11 9z" />
          <path d="M24 18v15M24 24l-9 11M24 24l9 11M24 28l-5 7M24 28l5 7" />
          <path d="M7 38c3 2 6 2 9 0s6-2 9 0 6 2 9 0 6-2 7 0" />
        </>
      );
    case "coastal":
      return (
        <>
          <circle cx="36" cy="12" r="4" />
          <path d="M16 34c0-9 2-15 6-20M22 14c-5-2-9-1-12 2M22 14c-1-4 2-7 6-8M22 14c5 0 8 2 10 6" />
          <path d="M7 35h16M8 40c4 2 8 2 12 0s8-2 12 0 6 2 9 0" />
        </>
      );
    case "wetland":
      return (
        <>
          <path d="M24 9c5 7 9 12 9 17a9 9 0 1 1-18 0c0-5 4-10 9-17z" />
          <path d="M8 40c4 2 8 2 12 0s8-2 12 0 6 2 8 0" />
        </>
      );
    case "street-tree":
      return (
        <>
          {/* Trees + road */}
          <path d="M14 23a6 6 0 1 1 2-11.6A5.5 5.5 0 0 1 26 14a5.5 5.5 0 0 1 2 9H14z" />
          <path d="M21 23v6" />
          <path d="M8 38l8-9h16l8 9M24 30v2M24 35v3" />
        </>
      );
    case "full-sun":
      return (
        <>
          <circle cx="24" cy="24" r="8" />
          <path d="M24 7v5M24 36v5M7 24h5M36 24h5M12 12l3.5 3.5M32.5 32.5L36 36M36 12l-3.5 3.5M15.5 32.5L12 36" />
        </>
      );
    case "partial-shade":
      return (
        <>
          <circle cx="20" cy="18" r="6" />
          <path d="M20 7v3M9 18h3M12.2 10.2l2.1 2.1M27.8 10.2l-2.1 2.1" />
          <path d="M18 35h16a6 6 0 0 0 1-11.9A7.5 7.5 0 0 0 20.5 22a6.5 6.5 0 0 0-2.5 13z" />
        </>
      );
    case "moderate-water":
      return (
        <>
          {/* Watering can like NParks */}
          <path d="M17 21h14l2 14H15l2-14z" />
          <path d="M31 23c4 0 6 2 6 5s-2 5-5 5" />
          <path d="M16 25l-7-6" />
          <path d="M8 17l2 3" />
          <path d="M19 21c0-4 2-7 5-7s5 3 5 7" />
        </>
      );
    case "water-loving":
      return (
        <>
          <path d="M16 11c4 5 7 9 7 13a7 7 0 1 1-14 0c0-4 3-8 7-13z" />
          <path d="M32 15c3.5 4.5 6 8 6 11a6 6 0 1 1-12 0c0-3 2.5-6.5 6-11z" />
          <path d="M8 39c4 2 8 2 12 0s8-2 12 0 6 2 8 0" />
        </>
      );
    case "drought-tolerant":
      return (
        <>
          {/* Cactus like NParks */}
          <path d="M21 40V14a3 3 0 0 1 6 0v26" />
          <path d="M21 26h-4a3 3 0 0 1-3-3v-5a2.5 2.5 0 0 1 5 0v3h2" />
          <path d="M27 23h4a3 3 0 0 0 3-3v-4a2.5 2.5 0 0 0-5 0v2h-2" />
          <path d="M15 40h18" />
        </>
      );
  }
}
