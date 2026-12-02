import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  Marker,
} from "react-simple-maps";

import {
  WORLD_BANDS,
  bandColor,
  bandFeature,
  formatUtcOffsetHours,
  timeForUtcOffset,
  utcOffsetFromLongitude,
  type UtcOffsetHours,
  type WorldCity,
} from "@/lib/worldTimezones";

const WORLD_GEO_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

type TooltipState = { x: number; y: number; offset: UtcOffsetHours } | null;

export function WorldTimezoneMap({
  format,
  selectedOffset,
  setSelectedOffset,
  selectedCity,
  onSelectCity,
}: {
  format: "12" | "24";
  selectedOffset: UtcOffsetHours | null;
  setSelectedOffset: (o: UtcOffsetHours | null) => void;
  selectedCity: WorldCity | null;
  onSelectCity: (c: WorldCity) => void;
}) {
  const [tooltip, setTooltip] = useState<TooltipState>(null);
  const [position, setPosition] = useState<{
    coordinates: [number, number];
    zoom: number;
  }>({
    coordinates: [0, 10],
    zoom: 1,
  });

  useEffect(() => {
    if (!selectedCity) return;
    setPosition({
      coordinates: [selectedCity.lon, selectedCity.lat],
      zoom: 2.2,
    });
  }, [selectedCity]);

  const bandGeos = useMemo(
    () => WORLD_BANDS.map((b) => ({ ...bandFeature(b.offset), id: b.offset })),
    [],
  );

  const lonFromEvent = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xNorm = (e.clientX - rect.left) / rect.width;
    return xNorm * 360 - 180;
  };

  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const lon = lonFromEvent(e);
    setTooltip({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      offset: utcOffsetFromLongitude(lon),
    });
  };

  const onClick = (e: MouseEvent<SVGSVGElement>) => {
    const lon = lonFromEvent(e);
    const next = utcOffsetFromLongitude(lon);
    setSelectedOffset(selectedOffset === next ? null : next);
  };

  const zoomIn = () =>
    setPosition((p) => ({
      ...p,
      zoom: Math.min(4, Math.round((p.zoom + 0.5) * 10) / 10),
    }));
  const zoomOut = () =>
    setPosition((p) => ({
      ...p,
      zoom: Math.max(1, Math.round((p.zoom - 0.5) * 10) / 10),
    }));
  const reset = () => setPosition({ coordinates: [0, 10], zoom: 1 });

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur supports-[backdrop-filter]:bg-card/40">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={zoomIn}
          className="glass-card rounded-lg px-2.5 py-1.5 text-xs text-foreground hover:bg-accent transition-colors"
        >
          Zoom +
        </button>
        <button
          type="button"
          onClick={zoomOut}
          className="glass-card rounded-lg px-2.5 py-1.5 text-xs text-foreground hover:bg-accent transition-colors"
        >
          Zoom −
        </button>
        <button
          type="button"
          onClick={reset}
          className="glass-card rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
        >
          Reset
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <ComposableMap
          projection="geoEqualEarth"
          width={980}
          height={520}
          style={{ width: "100%", height: "auto" }}
          onMouseMove={onMove}
          onMouseLeave={() => setTooltip(null)}
          onClick={onClick}
        >
          <ZoomableGroup
            center={position.coordinates}
            zoom={position.zoom}
            onMoveEnd={(p) =>
              setPosition({
                coordinates: p.coordinates as [number, number],
                zoom: p.zoom,
              })
            }
          >
            {bandGeos.map((feature) => {
              const offset = feature.properties.offset as UtcOffsetHours;
              const isSelected = selectedOffset === offset;
              return (
                <Geography
                  key={`band-${offset}`}
                  geography={feature as any}
                  fill={bandColor(offset)}
                  stroke="transparent"
                  style={{
                    default: {
                      outline: "none",
                      opacity: isSelected ? 0.95 : 0.75,
                    },
                    hover: { outline: "none", opacity: 0.9 },
                    pressed: { outline: "none", opacity: 0.95 },
                  }}
                />
              );
            })}

            <Geographies geography={WORLD_GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="hsl(var(--card))"
                    stroke="hsl(var(--border))"
                    strokeWidth={1}
                    style={{
                      default: { outline: "none", opacity: 0.65 },
                      hover: { outline: "none", opacity: 0.75 },
                      pressed: { outline: "none", opacity: 0.65 },
                    }}
                  />
                ))
              }
            </Geographies>

            {selectedCity && (
              <Marker coordinates={[selectedCity.lon, selectedCity.lat]}>
                <motion.circle
                  initial={{ r: 0 }}
                  animate={{ r: 5 }}
                  className="fill-primary"
                  stroke="white"
                  strokeWidth={2}
                />
              </Marker>
            )}
          </ZoomableGroup>
        </ComposableMap>
      </motion.div>

      <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap gap-2">
        {QUICK_PINS.map((c) => {
          const active = selectedCity?.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCity(c)}
              className={[
                "glass-card rounded-full px-3 py-1.5 text-xs transition-colors",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent",
              ].join(" ")}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.12 }}
            className="absolute pointer-events-none z-30 rounded-lg px-3 py-2 text-sm bg-popover/90 backdrop-blur border border-border shadow-lg"
            style={{ left: tooltip.x + 10, top: tooltip.y - 10 }}
          >
            <div className="font-semibold text-foreground">
              {formatUtcOffsetHours(tooltip.offset)}
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              {timeForUtcOffset(tooltip.offset, format)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const QUICK_PINS: WorldCity[] = [
  {
    id: "lon",
    name: "London",
    country: "GB",
    lat: 51.5072,
    lon: -0.1276,
    timeZone: "Europe/London",
  },
  {
    id: "nyc",
    name: "New York",
    country: "US",
    lat: 40.7128,
    lon: -74.006,
    timeZone: "America/New_York",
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
    id: "tok",
    name: "Tokyo",
    country: "JP",
    lat: 35.6762,
    lon: 139.6503,
    timeZone: "Asia/Tokyo",
  },
  {
    id: "syd",
    name: "Sydney",
    country: "AU",
    lat: -33.8688,
    lon: 151.2093,
    timeZone: "Australia/Sydney",
  },
];
