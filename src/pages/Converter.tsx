import { useState } from 'react';
import { ZONE_DISPLAY, ZONE_HEX, type ZoneName } from '@/lib/timezones';
import { motion } from 'framer-motion';

const allZones: ZoneName[] = ['pacific', 'mountain', 'central', 'eastern', 'alaska', 'hawaii'];

export default function ConverterPage() {
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [sourceZone, setSourceZone] = useState<ZoneName>('eastern');

  const getConvertedTime = (targetZone: ZoneName) => {
    const offsets: Record<ZoneName, number> = {
      eastern: -5, central: -6, mountain: -7, pacific: -8, alaska: -9, hawaii: -10,
    };
    const diff = offsets[targetZone] - offsets[sourceZone];
    let h = (hour + diff + 24) % 24;
    const period = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${minute.toString().padStart(2, '0')} ${period}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="text-2xl font-display font-bold text-foreground mb-6">
        Time Zone Converter
      </h2>

      <div className="glass-card rounded-xl p-6 mb-6">
        <div className="flex flex-wrap items-end gap-4 mb-6">
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Hour</label>
            <input
              type="number"
              min={0} max={23}
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
              className="w-20 glass-card rounded-lg px-3 py-2 text-foreground font-mono bg-transparent focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">Minute</label>
            <input
              type="number"
              min={0} max={59}
              value={minute}
              onChange={(e) => setMinute(Number(e.target.value))}
              className="w-20 glass-card rounded-lg px-3 py-2 text-foreground font-mono bg-transparent focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm text-muted-foreground mb-1">From Zone</label>
            <select
              value={sourceZone}
              onChange={(e) => setSourceZone(e.target.value as ZoneName)}
              className="glass-card rounded-lg px-3 py-2 text-foreground bg-transparent focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {allZones.map((z) => (
                <option key={z} value={z} className="bg-card">
                  {ZONE_DISPLAY[z].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {allZones.map((zone) => {
            const color = ZONE_HEX[zone];
            return (
              <div
                key={zone}
                className="glass-card rounded-lg overflow-hidden"
              >
                <div className="h-1" style={{ backgroundColor: color }} />
                <div className="p-3">
                  <div className="text-sm text-muted-foreground capitalize">{ZONE_DISPLAY[zone].label}</div>
                  <div className="font-mono text-xl font-bold text-foreground">
                    {getConvertedTime(zone)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
