import { STATES } from '@/lib/states';
import { STATE_TIMEZONES, getZoneName, ZONE_HEX, ZONE_DISPLAY } from '@/lib/timezones';
import { useCurrentTimes } from '@/hooks/useTime';
import { motion } from 'framer-motion';

interface StateGridProps {
  format: '12' | '24';
  search: string;
}

export default function StateGrid({ format, search }: StateGridProps) {
  const times = useCurrentTimes(format);

  const filtered = STATES.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.abbr.toLowerCase().includes(search.toLowerCase()) ||
      s.capital.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
      {filtered.map((state, i) => {
        const tz = STATE_TIMEZONES[state.abbr];
        const zone = getZoneName(tz);
        const color = ZONE_HEX[zone];
        const t = times[tz];

        return (
          <motion.div
            key={state.abbr}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.02, duration: 0.3 }}
            className="glass-card rounded-lg overflow-hidden hover:scale-[1.03] transition-transform"
          >
            <div className="h-1" style={{ backgroundColor: color }} />
            <div className="p-3">
              <div className="text-sm font-semibold text-foreground truncate">
                {state.name}
              </div>
              <div className="font-mono text-lg font-bold text-foreground mt-1">
                {t?.time || '--:--'}
              </div>
              <div className="text-xs text-muted-foreground font-mono">
                {t?.date || '---'}
              </div>
              <div
                className="text-xs mt-1 font-medium capitalize"
                style={{ color }}
              >
                {zone}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
