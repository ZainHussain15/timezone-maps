export type UtcOffsetHours = number; // -12..12 (simple longitude bands)

export type WorldCity = {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  timeZone: string;
};

export const WORLD_CITIES: WorldCity[] = [
  {
    id: "nyc",
    name: "New York",
    country: "US",
    lat: 40.7128,
    lon: -74.006,
    timeZone: "America/New_York",
  },
  {
    id: "la",
    name: "Los Angeles",
    country: "US",
    lat: 34.0522,
    lon: -118.2437,
    timeZone: "America/Los_Angeles",
  },
  {
    id: "chi",
    name: "Chicago",
    country: "US",
    lat: 41.8781,
    lon: -87.6298,
    timeZone: "America/Chicago",
  },
  {
    id: "mex",
    name: "Mexico City",
    country: "MX",
    lat: 19.4326,
    lon: -99.1332,
    timeZone: "America/Mexico_City",
  },
  {
    id: "sao",
    name: "São Paulo",
    country: "BR",
    lat: -23.5505,
    lon: -46.6333,
    timeZone: "America/Sao_Paulo",
  },
  {
    id: "bue",
    name: "Buenos Aires",
    country: "AR",
    lat: -34.6037,
    lon: -58.3816,
    timeZone: "America/Argentina/Buenos_Aires",
  },
  {
    id: "scl",
    name: "Santiago",
    country: "CL",
    lat: -33.4489,
    lon: -70.6693,
    timeZone: "America/Santiago",
  },
  {
    id: "lon",
    name: "London",
    country: "GB",
    lat: 51.5072,
    lon: -0.1276,
    timeZone: "Europe/London",
  },
  {
    id: "par",
    name: "Paris",
    country: "FR",
    lat: 48.8566,
    lon: 2.3522,
    timeZone: "Europe/Paris",
  },
  {
    id: "ber",
    name: "Berlin",
    country: "DE",
    lat: 52.52,
    lon: 13.405,
    timeZone: "Europe/Berlin",
  },
  {
    id: "rom",
    name: "Rome",
    country: "IT",
    lat: 41.9028,
    lon: 12.4964,
    timeZone: "Europe/Rome",
  },
  {
    id: "mad",
    name: "Madrid",
    country: "ES",
    lat: 40.4168,
    lon: -3.7038,
    timeZone: "Europe/Madrid",
  },
  {
    id: "ist",
    name: "Istanbul",
    country: "TR",
    lat: 41.0082,
    lon: 28.9784,
    timeZone: "Europe/Istanbul",
  },
  {
    id: "mos",
    name: "Moscow",
    country: "RU",
    lat: 55.7558,
    lon: 37.6173,
    timeZone: "Europe/Moscow",
  },
  {
    id: "cai",
    name: "Cairo",
    country: "EG",
    lat: 30.0444,
    lon: 31.2357,
    timeZone: "Africa/Cairo",
  },
  {
    id: "cas",
    name: "Casablanca",
    country: "MA",
    lat: 33.5731,
    lon: -7.5898,
    timeZone: "Africa/Casablanca",
  },
  {
    id: "jnb",
    name: "Johannesburg",
    country: "ZA",
    lat: -26.2041,
    lon: 28.0473,
    timeZone: "Africa/Johannesburg",
  },
  {
    id: "nrb",
    name: "Nairobi",
    country: "KE",
    lat: -1.2864,
    lon: 36.8172,
    timeZone: "Africa/Nairobi",
  },
  {
    id: "dxb",
    name: "Dubai",
    country: "AE",
    lat: 25.2048,
    lon: 55.2708,
    timeZone: "Asia/Dubai",
  },
  {
    id: "ruh",
    name: "Riyadh",
    country: "SA",
    lat: 24.7136,
    lon: 46.6753,
    timeZone: "Asia/Riyadh",
  },
  {
    id: "khi",
    name: "Karachi",
    country: "PK",
    lat: 24.8607,
    lon: 67.0011,
    timeZone: "Asia/Karachi",
  },
  {
    id: "kbl",
    name: "Kabul",
    country: "AF",
    lat: 34.5553,
    lon: 69.2075,
    timeZone: "Asia/Kabul",
  },
  {
    id: "del",
    name: "Delhi",
    country: "IN",
    lat: 28.6139,
    lon: 77.209,
    timeZone: "Asia/Kolkata",
  },
  {
    id: "bom",
    name: "Mumbai",
    country: "IN",
    lat: 19.076,
    lon: 72.8777,
    timeZone: "Asia/Kolkata",
  },
  {
    id: "dka",
    name: "Dhaka",
    country: "BD",
    lat: 23.8103,
    lon: 90.4125,
    timeZone: "Asia/Dhaka",
  },
  {
    id: "bkk",
    name: "Bangkok",
    country: "TH",
    lat: 13.7563,
    lon: 100.5018,
    timeZone: "Asia/Bangkok",
  },
  {
    id: "sin",
    name: "Singapore",
    country: "SG",
    lat: 1.3521,
    lon: 103.8198,
    timeZone: "Asia/Singapore",
  },
  {
    id: "hkg",
    name: "Hong Kong",
    country: "HK",
    lat: 22.3193,
    lon: 114.1694,
    timeZone: "Asia/Hong_Kong",
  },
  {
    id: "pek",
    name: "Beijing",
    country: "CN",
    lat: 39.9042,
    lon: 116.4074,
    timeZone: "Asia/Shanghai",
  },
  {
    id: "sel",
    name: "Seoul",
    country: "KR",
    lat: 37.5665,
    lon: 126.978,
    timeZone: "Asia/Seoul",
  },
  {
    id: "tok",
    name: "Tokyo",
    country: "JP",
    lat: 35.6762,
    lon: 139.6503,
    timeZone: "Asia/Tokyo",
  },
  {
    id: "per",
    name: "Perth",
    country: "AU",
    lat: -31.9523,
    lon: 115.8613,
    timeZone: "Australia/Perth",
  },
  {
    id: "mel",
    name: "Melbourne",
    country: "AU",
    lat: -37.8136,
    lon: 144.9631,
    timeZone: "Australia/Melbourne",
  },
  {
    id: "syd",
    name: "Sydney",
    country: "AU",
    lat: -33.8688,
    lon: 151.2093,
    timeZone: "Australia/Sydney",
  },
  {
    id: "akl",
    name: "Auckland",
    country: "NZ",
    lat: -36.8485,
    lon: 174.7633,
    timeZone: "Pacific/Auckland",
  },
];

export function formatUtcOffsetHours(offset: UtcOffsetHours) {
  if (offset === 0) return "UTC±0";
  return `UTC${offset > 0 ? "+" : ""}${offset}`;
}

export function clampUtcOffsetHours(offset: number): UtcOffsetHours {
  return Math.max(-12, Math.min(12, Math.round(offset))) as UtcOffsetHours;
}

export function utcOffsetFromLongitude(lon: number): UtcOffsetHours {
  const offset = Math.floor((lon + 7.5) / 15);
  return clampUtcOffsetHours(offset);
}

export function timeForUtcOffset(offset: UtcOffsetHours, format: "12" | "24") {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const shifted = new Date(utcMs + offset * 3_600_000);
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: format === "12",
    timeZone: "UTC",
  }).format(shifted);
}

export function timeForIanaZone(timeZone: string, format: "12" | "24") {
  const now = new Date();
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: format === "12",
  }).format(now);
}

export function offsetLabelForIanaZone(timeZone: string) {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "shortOffset",
  }).formatToParts(now);
  const tz = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
  return tz.replace("GMT", "UTC");
}

export function bandFeature(offset: UtcOffsetHours) {
  const start = offset === -12 ? -180 : (offset - 0.5) * 15;
  const end = offset === 12 ? 180 : (offset + 0.5) * 15;
  return {
    type: "Feature" as const,
    properties: { offset },
    geometry: {
      type: "Polygon" as const,
      coordinates: [
        [
          [start, -90],
          [end, -90],
          [end, 90],
          [start, 90],
          [start, -90],
        ],
      ],
    },
  };
}

export const WORLD_BANDS: { offset: UtcOffsetHours; label: string }[] =
  Array.from({ length: 25 }, (_, i) => {
    const offset = (i - 12) as UtcOffsetHours;
    return { offset, label: formatUtcOffsetHours(offset) };
  });

export function bandColor(offset: UtcOffsetHours) {
  // Color palette similar to US map with vibrant, distinct colors
  const colorMap: Record<string, string> = {
    "-12": "#6366F1", // Indigo
    "-11": "#8B5CF6", // Violet
    "-10": "#A855F7", // Purple
    "-9": "#D946EF", // Magenta
    "-8": "#EC4899", // Pink
    "-7": "#F43F5E", // Rose
    "-6": "#EF4444", // Red
    "-5": "#F97316", // Orange
    "-4": "#F59E0B", // Amber
    "-3": "#EABB4D", // Honey
    "-2": "#FBBF24", // Yellow
    "-1": "#FACC15", // Light Yellow
    "0": "#10B981", // Green (UTC)
    "1": "#06B6D4", // Cyan
    "2": "#0EA5E9", // Sky
    "3": "#3B82F6", // Blue
    "4": "#6366F1", // Indigo
    "5": "#8B5CF6", // Violet
    "6": "#A855F7", // Purple
    "7": "#D946EF", // Magenta
    "8": "#EC4899", // Pink
    "9": "#F43F5E", // Rose
    "10": "#EF4444", // Red
    "11": "#F97316", // Orange
    "12": "#F59E0B", // Amber
  };

  return colorMap[String(offset)] || "#6366F1";
}
