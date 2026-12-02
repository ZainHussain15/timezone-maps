import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { useTime } from "@/hooks/useTime";
import { getStateByAbbr } from "@/lib/states";
import { getZoneName, STATE_TIMEZONES, ZONE_HEX } from "@/lib/timezones";

export default function TimeInState() {
  const { state } = useParams<{ state: string }>();
  const abbr = state?.toUpperCase() || "";
  const stateInfo = getStateByAbbr(abbr);

  if (!stateInfo) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <div className="container max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-display font-bold text-foreground">State not found</h1>
          <Link to="/" className="text-primary hover:underline mt-4 inline-block">
            ← Back to US map
          </Link>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const tz = STATE_TIMEZONES[abbr];
  const zone = getZoneName(tz);
  const color = ZONE_HEX[zone];
  const { time, date } = useTime(tz);

  const utcOffset =
    new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      timeZoneName: "longOffset",
    })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value || "";

  const isDST = (() => {
    const year = new Date().getFullYear();
    const jan = new Date(year, 0, 1);
    const jul = new Date(year, 6, 1);
    const janOffset = new Date(jan.toLocaleString("en-US", { timeZone: tz })).getTime();
    const julOffset = new Date(jul.toLocaleString("en-US", { timeZone: tz })).getTime();
    const nowStr = new Date().toLocaleString("en-US", { timeZone: tz });
    return Math.abs(new Date(nowStr).getTime() - janOffset) !== Math.abs(new Date(nowStr).getTime() - julOffset);
  })();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
          <Link to="/" className="text-primary hover:underline text-sm mb-6 inline-block">
            ← Back to US map
          </Link>

          <div className="glass-card rounded-xl overflow-hidden">
            <div className="h-2" style={{ backgroundColor: color }} />
            <div className="p-6 sm:p-8">
              <h1 className="text-3xl font-display font-bold text-foreground mb-2">
                What Time Is It in {stateInfo.name}?
              </h1>
              <p className="text-muted-foreground mb-6">
                {stateInfo.name} ({abbr}) is in the{" "}
                <span className="capitalize font-semibold" style={{ color }}>
                  {zone}
                </span>{" "}
                time zone.
              </p>

              <div className="glass-card rounded-xl p-6 mb-6">
                <div className="font-mono text-5xl font-bold text-foreground text-center">{time}</div>
                <div className="text-center text-muted-foreground font-mono mt-2">{date}</div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="glass-card rounded-lg p-4">
                  <div className="text-muted-foreground">Capital</div>
                  <div className="text-foreground font-semibold">{stateInfo.capital}</div>
                </div>
                <div className="glass-card rounded-lg p-4">
                  <div className="text-muted-foreground">Time Zone</div>
                  <div className="text-foreground font-semibold capitalize">{zone}</div>
                </div>
                <div className="glass-card rounded-lg p-4">
                  <div className="text-muted-foreground">UTC Offset</div>
                  <div className="text-foreground font-semibold">{utcOffset}</div>
                </div>
                <div className="glass-card rounded-lg p-4">
                  <div className="text-muted-foreground">DST Active</div>
                  <div className="text-foreground font-semibold">{isDST ? "Yes" : "No"}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
      <SiteFooter />
    </div>
  );
}
