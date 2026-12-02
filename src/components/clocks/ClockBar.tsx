import { ZONE_DISPLAY, ZONE_HEX, type ZoneName } from '@/lib/timezones';
import { useCurrentTimes } from '@/hooks/useTime';
import { motion } from 'framer-motion';

interface ClockBarProps {
  format: '12' | '24';
}

const mainZones: ZoneName[] = ['pacific', 'mountain', 'central', 'eastern'];

export default function ClockBar({ format }: ClockBarProps) {
  const times = useCurrentTimes(format);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full">
      {mainZones.map((zone, i) => {
        const info = ZONE_DISPLAY[zone];
        const t = times[info.tz];
        const color = ZONE_HEX[zone];

        return (
          <motion.div
            key={zone}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="glass-card rounded-xl p-5 sm:p-6 relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ backgroundColor: color }}
            />
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-base font-medium text-muted-foreground">
                {info.label} {"\u00b7"} {info.city}
              </span>
            </div>
            <div className="font-mono text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
              {t?.time || '--:--:--'}
            </div>
            <div className="text-xs text-muted-foreground mt-1 font-mono">
              {t?.date || '---'}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
