import { useMemo } from "react";
import { motion } from "framer-motion";

import { useTime } from "@/hooks/useTime";
import { getStateByAbbr } from "@/lib/states";
import { getZoneName, STATE_TIMEZONES, ZONE_DISPLAY, ZONE_HEX } from "@/lib/timezones";
import { useMotionTokens } from "@/lib/motion";

function getShortOffsetMinutes(timeZone: string, at: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "shortOffset" }).formatToParts(at);
  const raw = parts.find((p) => p.type === "timeZoneName")?.value ?? ""; // e.g. "GMT+5", "GMT-04:00"
  const utc = raw.replace("GMT", "UTC");
  const m = /^UTC(?<sign>[+-])(?<h>\d{1,2})(?::(?<min>\d{2}))?$/.exec(utc);
  if (!m?.groups) return null;
  const sign = m.groups.sign === "-" ? -1 : 1;
  const hours = Number(m.groups.h);
  const minutes = m.groups.min ? Number(m.groups.min) : 0;
  return sign * (hours * 60 + minutes);
}

function formatDiffMinutes(diffMinutes: number) {
  const sign = diffMinutes === 0 ? "" : diffMinutes > 0 ? "+" : "-";
  const abs = Math.abs(diffMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m ? `${sign}${h}h ${m}m` : `${sign}${h}h`;
}

export function USDetailsPanel({
  abbr,
  format,
}: {
  abbr: string | null;
  format: "12" | "24";
}) {
  const t = useMotionTokens();
  const stateInfo = useMemo(() => (abbr ? getStateByAbbr(abbr) : undefined), [abbr]);
  const tz = abbr ? STATE_TIMEZONES[abbr] : undefined;
  const zone = tz ? getZoneName(tz) : undefined;
  const color = zone ? ZONE_HEX[zone] : undefined;
  const { time, date } = useTime(tz || "America/New_York", format);

  const youTz = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone, []);
  const now = new Date();
  const youOffset = getShortOffsetMinutes(youTz, now);
  const stateOffset = tz ? getShortOffsetMinutes(tz, now) : null;
  const diff = youOffset !== null && stateOffset !== null ? stateOffset - youOffset : null;

  const utcOffsetLong = tz
    ? new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" })
        .formatToParts(now)
        .find((p) => p.type === "timeZoneName")?.value ?? ""
    : "";

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden"
      initial={t.reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={t.reduced ? { duration: 0 } : { duration: t.durationMd, ease: "easeOut" }}
      whileHover={t.reduced ? undefined : { scale: t.hoverScale }}
    >
      <div className="h-1.5" style={{ backgroundColor: color ?? "hsl(var(--border))" }} />
      <div className="p-5">
        <div className="text-xs text-muted-foreground">Selected</div>
        <div className="mt-1 text-xl font-display font-bold text-foreground">
          {stateInfo ? `${stateInfo.name} (${stateInfo.abbr})` : "Tap a state"}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="glass-card rounded-xl p-3">
            <div className="text-xs text-muted-foreground">Local time</div>
            <div className="font-mono text-lg font-bold text-foreground">{stateInfo ? time : "--:--"}</div>
            <div className="text-xs text-muted-foreground mt-1">{stateInfo ? date : ""}</div>
          </div>
          <div className="glass-card rounded-xl p-3">
            <div className="text-xs text-muted-foreground">Difference vs you</div>
            <div className="font-mono text-lg font-bold text-foreground">{diff === null ? "—" : formatDiffMinutes(diff)}</div>
            <div className="text-xs text-muted-foreground mt-1 truncate">{youTz}</div>
          </div>
        </div>

        {stateInfo && tz && zone && (
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="glass-card rounded-xl p-3">
              <div className="text-xs text-muted-foreground">Capital</div>
              <div className="text-foreground font-semibold">{stateInfo.capital}</div>
            </div>
            <div className="glass-card rounded-xl p-3">
              <div className="text-xs text-muted-foreground">Time zone</div>
              <div className="text-foreground font-semibold">
                {ZONE_DISPLAY[zone]?.label} ({utcOffsetLong})
              </div>
              <div className="text-xs text-muted-foreground mt-1 truncate">{tz}</div>
            </div>
          </div>
        )}

        <div className="mt-4 text-xs text-muted-foreground leading-relaxed">
          Tip: hover for quick preview, click/tap to lock selection. For meetings, compare the difference vs your browser timezone.
        </div>
      </div>
    </motion.div>
  );
}
