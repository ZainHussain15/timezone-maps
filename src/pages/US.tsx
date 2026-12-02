import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";

import ClockBar from "@/components/clocks/ClockBar";
import MapToolbar from "@/components/controls/MapToolbar";
import StateGrid from "@/components/grid/StateGrid";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import USMap from "@/components/map/USMap";
import { USDetailsPanel } from "@/components/us/USDetailsPanel";
import { USSearch } from "@/components/us/USSearch";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { TIMEZONE_ZONE_NAME, getZoneName, ZONE_HEX } from "@/lib/timezones";
import { useMotionTokens } from "@/lib/motion";

type LabelMode = "name" | "abbr" | "blank";

export default function US() {
  const t = useMotionTokens();
  const [labelMode, setLabelMode] = useState<LabelMode>("abbr");
  const [format, setFormat] = useState<"12" | "24">("12");
  const [search, setSearch] = useState("");
  const [hoveredAbbr, setHoveredAbbr] = useState<string | null>(null);
  const [selectedAbbr, setSelectedAbbr] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const shownAbbr = selectedAbbr ?? hoveredAbbr;
  const youTz = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    [],
  );
  const youZoneColor = useMemo(() => {
    if (!TIMEZONE_ZONE_NAME[youTz]) return undefined;
    const z = getZoneName(youTz);
    return ZONE_HEX[z] ?? undefined;
  }, [youTz]);

  const onSelectState = (abbr: string) => {
    setSelectedAbbr((prev) => (prev === abbr ? null : abbr));
    if (isMobile) setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="container max-w-7xl mx-auto px-4 py-6 space-y-6">
        <motion.div
          initial={t.reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            t.reduced
              ? { duration: 0 }
              : { duration: t.durationMd, ease: "easeOut" }
          }
          className="text-center mb-2"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
            US Time Zones Map
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Hover for a quick preview, click/tap to lock a state, and search to
            jump instantly.
          </p>
          <div className="mt-4 flex justify-center">
            <div className="glass-card rounded-full px-4 py-2 text-xs text-muted-foreground max-w-full truncate">
              Your browser timezone:{" "}
              <span
                className="text-foreground font-medium"
                style={{ color: youZoneColor }}
              >
                {youTz}
              </span>
            </div>
          </div>
        </motion.div>

        <ClockBar format={format} />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
          <div className="space-y-4">
            <MapToolbar
              labelMode={labelMode}
              setLabelMode={setLabelMode}
              format={format}
              setFormat={setFormat}
              search={search}
              setSearch={setSearch}
              showSearch={false}
            />

            <div id="us-map" className="relative scroll-mt-28">
              <div className="absolute inset-0 pointer-events-none rounded-2xl bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
              <USMap
                labelMode={labelMode}
                format={format}
                selectedAbbr={selectedAbbr}
                onStateHover={(abbr) => setHoveredAbbr(abbr)}
                onStateLeave={() => setHoveredAbbr(null)}
                onStateClick={(abbr) => {
                  onSelectState(abbr);
                }}
              />
            </div>

            <div>
              <h3 className="text-xl font-display font-bold text-foreground mb-4">
                US Time Now
              </h3>
              <StateGrid format={format} search={search} />
            </div>
          </div>

          <div className="space-y-4">
            <div id="us-search" className="scroll-mt-28">
              <USSearch
                format={format}
                setGridSearch={setSearch}
                onSelectState={onSelectState}
                onClear={() => {
                  setSelectedAbbr(null);
                  setHoveredAbbr(null);
                }}
              />
            </div>
            <div className="hidden lg:block">
              <div className="flex items-start justify-between gap-2 mb-4">
                <h3 className="text-lg font-semibold text-foreground">
                  Details
                </h3>
                {shownAbbr && (
                  <button
                    onClick={() => {
                      setSelectedAbbr(null);
                      setHoveredAbbr(null);
                    }}
                    className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                    aria-label="Clear selection"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <USDetailsPanel abbr={shownAbbr} format={format} />
              <div className="mt-3 text-xs text-muted-foreground">
                Want the world view?{" "}
                <a
                  href="/world"
                  className="text-primary underline underline-offset-4 hover:text-primary/90"
                >
                  Open World Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />

      <Drawer open={drawerOpen && isMobile} onOpenChange={setDrawerOpen}>
        <DrawerContent className="px-4 pb-6">
          <DrawerHeader className="px-0 flex items-center justify-between">
            <DrawerTitle className="font-display">Details</DrawerTitle>
            {shownAbbr && (
              <button
                onClick={() => {
                  setSelectedAbbr(null);
                  setHoveredAbbr(null);
                  setDrawerOpen(false);
                }}
                className="p-1.5 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Clear selection"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </DrawerHeader>
          <USDetailsPanel abbr={shownAbbr} format={format} />
          {selectedAbbr && (
            <div className="mt-4">
              <button
                type="button"
                className="w-full glass-card rounded-xl py-3 text-sm text-foreground"
                onClick={() =>
                  navigate(`/time-in/${selectedAbbr.toLowerCase()}`)
                }
              >
                Open full page
              </button>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
