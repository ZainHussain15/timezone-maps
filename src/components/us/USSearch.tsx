import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { STATES, type StateInfo } from "@/lib/states";
import { STATE_TIMEZONES } from "@/lib/timezones";
import { useMotionTokens } from "@/lib/motion";

function timeForZoneAt(now: Date, timeZone: string, format: "12" | "24") {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: format === "12",
  }).format(now);
}

function offsetLabel(timeZone: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "shortOffset",
  }).formatToParts(now);
  const tz = parts.find((p) => p.type === "timeZoneName")?.value ?? "";
  return tz.replace("GMT", "UTC");
}

export function USSearch({
  format,
  onSelectState,
  setGridSearch,
  onClear,
}: {
  format: "12" | "24";
  onSelectState: (abbr: string) => void;
  setGridSearch: (q: string) => void;
  onClear?: () => void;
}) {
  const t = useMotionTokens();
  const [q, setQ] = useState("");
  const qDebounced = useDebouncedValue(q, 120);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const results = useMemo(() => {
    const query = qDebounced.trim().toLowerCase();
    if (!query) return STATES;
    return STATES.filter((s) =>
      `${s.name} ${s.abbr} ${s.capital}`.toLowerCase().includes(query),
    );
  }, [qDebounced]);

  const onPick = (s: StateInfo) => {
    setQ(`${s.name}`);
    setGridSearch(s.name);
    onSelectState(s.abbr);
  };

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden"
      initial={t.reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        t.reduced
          ? { duration: 0 }
          : { duration: t.durationMd, ease: "easeOut" }
      }
      whileHover={t.reduced ? undefined : { scale: t.hoverScale }}
    >
      <Command shouldFilter={false}>
        <div className="flex items-center gap-2 px-3 border-b border-border/70">
          <Search className="h-4 w-4 text-muted-foreground" />
          <CommandInput
            value={q}
            onValueChange={setQ}
            placeholder="Search a state or capital (e.g. Texas, Austin)…"
            className="h-10"
          />
          {q && (
            <button
              onClick={() => {
                setQ("");
                setGridSearch("");
                onClear?.();
              }}
              className="p-1 hover:bg-primary/10 rounded-lg transition-colors text-muted-foreground hover:text-foreground shrink-0"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <CommandList className="max-h-[320px]">
          <CommandEmpty>No matches.</CommandEmpty>
          <CommandGroup heading="States">
            {results.map((s) => {
              const tz = STATE_TIMEZONES[s.abbr];
              const t = tz ? timeForZoneAt(now, tz, format) : "--:--";
              const off = tz ? offsetLabel(tz, now) : "";
              return (
                <CommandItem
                  key={s.abbr}
                  value={s.abbr}
                  onSelect={() => onPick(s)}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="truncate font-medium text-foreground">
                      {s.name}{" "}
                      <span className="text-muted-foreground font-normal">
                        ({s.abbr})
                      </span>
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {s.capital}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-xs text-muted-foreground">
                      {off}
                    </div>
                    <div className="font-mono text-sm text-foreground">{t}</div>
                  </div>
                </CommandItem>
              );
            })}
          </CommandGroup>
        </CommandList>
      </Command>
    </motion.div>
  );
}
