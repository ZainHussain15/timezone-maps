import { useMemo, useState } from "react";
import { Search } from "lucide-react";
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
import {
  WORLD_CITIES,
  WORLD_BANDS,
  type WorldCity,
  timeForUtcOffset,
  timeForIanaZone,
  offsetLabelForIanaZone,
  bandColor,
} from "@/lib/worldTimezones";
import { useMotionTokens } from "@/lib/motion";

export function WorldSearch({
  format,
  onSelectCity,
}: {
  format: "12" | "24";
  onSelectCity: (city: WorldCity) => void;
}) {
  const t = useMotionTokens();
  const [q, setQ] = useState("");
  const qDebounced = useDebouncedValue(q, 120);

  const results = useMemo(() => {
    const query = qDebounced.trim().toLowerCase();
    if (!query) return { cities: WORLD_CITIES, timezones: [] };

    const citiesFiltered = WORLD_CITIES.filter((c) =>
      `${c.name} ${c.country} ${c.timeZone}`.toLowerCase().includes(query),
    );
    const timezonesFiltered = WORLD_BANDS.filter((b) =>
      b.label.toLowerCase().includes(query),
    );

    return { cities: citiesFiltered, timezones: timezonesFiltered };
  }, [qDebounced]);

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
            placeholder="Search a city or timezone (e.g. Tokyo, Europe/London)…"
            className="h-10"
          />
        </div>
        <CommandList className="max-h-[320px]">
          <CommandEmpty>No matches.</CommandEmpty>
          <CommandGroup heading="Cities">
            {results.cities.map((c) => (
              <CommandItem
                key={c.id}
                value={c.id}
                onSelect={() => onSelectCity(c)}
                className="flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium text-foreground">
                    {c.name}{" "}
                    <span className="text-muted-foreground font-normal">
                      ({c.country})
                    </span>
                  </div>
                  <div className="truncate text-xs text-muted-foreground">
                    {c.timeZone}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-xs text-muted-foreground">
                    {offsetLabelForIanaZone(c.timeZone)}
                  </div>
                  <div className="font-mono text-sm text-foreground">
                    {timeForIanaZone(c.timeZone, format)}
                  </div>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
          {results.timezones.length > 0 && (
            <CommandGroup heading="Timezones">
              {results.timezones.map((tz) => (
                <div
                  key={`tz-${tz.offset}`}
                  className="px-2 py-2 flex items-center justify-between text-sm cursor-pointer hover:bg-accent rounded-md transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: bandColor(tz.offset) }}
                    />
                    <span className="text-foreground font-medium">
                      {tz.label}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-xs text-foreground">
                      {timeForUtcOffset(tz.offset, format)}
                    </div>
                  </div>
                </div>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </Command>
    </motion.div>
  );
}
