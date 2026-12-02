import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WorldSearch } from "@/components/world/WorldSearch";
import { WorldTimezoneMap } from "@/components/world/WorldTimezoneMap";
import {
  formatUtcOffsetHours,
  offsetLabelForIanaZone,
  timeForIanaZone,
  timeForUtcOffset,
  utcOffsetFromLongitude,
  type UtcOffsetHours,
  type WorldCity,
} from "@/lib/worldTimezones";

export default function Index() {
  const [format, setFormat] = useState<"12" | "24">("12");
  const [selectedOffset, setSelectedOffset] = useState<UtcOffsetHours | null>(0);
  const [selectedCity, setSelectedCity] = useState<WorldCity | null>(null);

  const selectionTitle = useMemo(() => {
    if (selectedCity) return `${selectedCity.name} (${selectedCity.country})`;
    if (selectedOffset === null) return "World";
    return formatUtcOffsetHours(selectedOffset);
  }, [selectedCity, selectedOffset]);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <div className="flex justify-center">
          <div className="glass-card rounded-full px-4 py-2 text-xs text-muted-foreground">
            Looking for the US-first experience?{" "}
            <a href="/" className="text-primary underline underline-offset-4 hover:text-primary/90">
              Open US Map
            </a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-2">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">World Time Zones Map</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Hover to preview a UTC band, click to pin it, or search a city for its local time.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
          <div id="world-map" className="space-y-4 scroll-mt-28">
            <div className="flex flex-wrap items-center gap-3">
              <div className="glass-card rounded-lg flex p-1 gap-0.5">
                {(["12", "24"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormat(f)}
                    className={[
                      "relative px-3 py-1.5 text-sm rounded-md transition-colors",
                      format === f ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                    ].join(" ")}
                  >
                    {format === f && (
                      <motion.div
                        layoutId="world-format-bg"
                        className="absolute inset-0 bg-primary rounded-md"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{f}HR</span>
                  </button>
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                Selected: <span className="text-foreground font-medium">{selectionTitle}</span>
              </div>
            </div>

            <WorldTimezoneMap
              format={format}
              selectedOffset={selectedOffset}
              setSelectedOffset={(o) => {
                setSelectedOffset(o);
                if (o !== null) setSelectedCity(null);
              }}
              selectedCity={selectedCity}
              onSelectCity={(c) => {
                setSelectedCity(c);
                setSelectedOffset(utcOffsetFromLongitude(c.lon));
              }}
            />
          </div>

          <div className="space-y-4">
            <div id="world-search" className="scroll-mt-28">
              <WorldSearch
                format={format}
                onSelectCity={(c) => {
                  setSelectedCity(c);
                  setSelectedOffset(utcOffsetFromLongitude(c.lon));
                }}
              />
            </div>

            <div className="glass-card rounded-2xl p-5">
              <div className="text-sm text-muted-foreground mb-1">Details</div>
              <div className="text-xl font-display font-bold text-foreground">{selectionTitle}</div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="glass-card rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">UTC band time</div>
                  <div className="font-mono text-lg font-bold text-foreground">
                    {selectedOffset === null ? "--:--" : timeForUtcOffset(selectedOffset, format)}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {selectedOffset === null ? "" : formatUtcOffsetHours(selectedOffset)}
                  </div>
                </div>
                <div className="glass-card rounded-xl p-3">
                  <div className="text-xs text-muted-foreground">City local time</div>
                  <div className="font-mono text-lg font-bold text-foreground">
                    {selectedCity ? timeForIanaZone(selectedCity.timeZone, format) : "--:--"}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {selectedCity ? offsetLabelForIanaZone(selectedCity.timeZone) : "Search a city"}
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Bands are longitude-based (15{"\u00b0"} per hour). Real timezone borders and DST can differ; city times use IANA zones via the Intl API.
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
