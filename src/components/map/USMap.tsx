import { useState, useMemo, useCallback } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Annotation,
  Marker,
  ZoomableGroup,
} from 'react-simple-maps';
import { FIPS_TO_ABBR, getStateByAbbr } from '@/lib/states';
import { STATE_TIMEZONES, getZoneName, ZONE_HEX, type ZoneName } from '@/lib/timezones';
import { useCurrentTimes } from '@/hooks/useTime';
import { motion, AnimatePresence } from 'framer-motion';
import { geoCentroid } from 'd3-geo';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

type LabelMode = 'name' | 'abbr' | 'blank';

interface USMapProps {
  labelMode: LabelMode;
  format: '12' | '24';
  onStateClick?: (abbr: string) => void;
  selectedAbbr?: string | null;
  onStateHover?: (abbr: string) => void;
  onStateLeave?: () => void;
}

// Manual offsets for small/oddly-shaped states
const STATE_LABEL_OFFSETS: Record<string, [number, number]> = {
  VT: [50, -8],
  NH: [34, 2],
  MA: [30, -1],
  RI: [28, 2],
  CT: [35, 10],
  NJ: [34, 1],
  DE: [33, 0],
  MD: [47, 10],
  DC: [36, 21],
  HI: [20, 10],
};

export default function USMap({
  labelMode,
  format,
  onStateClick,
  selectedAbbr,
  onStateHover,
  onStateLeave,
}: USMapProps) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; abbr: string } | null>(null);
  const times = useCurrentTimes(format);

  const getColor = useCallback((abbr: string): string => {
    const tz = STATE_TIMEZONES[abbr];
    if (!tz) return '#ddd';
    const zone = getZoneName(tz);
    return ZONE_HEX[zone];
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="rounded-xl p-2 sm:p-4 relative overflow-hidden border border-border bg-card"
    >
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{ scale: 1000 }}
        width={980}
        height={600}
        style={{ width: '100%', height: 'auto' }}
      >
        <ZoomableGroup minZoom={1} maxZoom={4}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) => (
              <>
                {geographies.map((geo) => {
                  const fips = geo.id;
                  const abbr = FIPS_TO_ABBR[fips];
                  if (!abbr) return null;
                  const fillColor = getColor(abbr);

                  const isDimmed = selectedAbbr && selectedAbbr !== abbr;
                  const isSelected = selectedAbbr === abbr;
                  const stroke = isSelected ? 'hsl(var(--primary))' : 'hsl(var(--border))';
                  const strokeWidth = isSelected ? 1.8 : 0.9;

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={fillColor}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      tabIndex={0}
                      role="button"
                      aria-label={`${getStateByAbbr(abbr)?.name ?? abbr} (${abbr})`}
                      style={{
                        default: {
                          outline: 'none',
                          opacity: isDimmed ? 0.35 : 0.9,
                          filter: isSelected ? 'brightness(1.08) drop-shadow(0 6px 10px rgba(0,0,0,0.12))' : 'none',
                        },
                        hover: { outline: 'none', opacity: 1, cursor: 'pointer', filter: 'brightness(1.1)' },
                        pressed: { outline: 'none', opacity: 0.7 },
                      }}
                      onMouseEnter={(e) => {
                        const rect = (e.target as SVGElement).closest('svg')?.getBoundingClientRect();
                        if (rect) {
                          setTooltip({
                            x: e.clientX - rect.left,
                            y: e.clientY - rect.top,
                            abbr,
                          });
                        }
                        onStateHover?.(abbr);
                      }}
                      onMouseLeave={() => {
                        setTooltip(null);
                        onStateLeave?.();
                      }}
                      onClick={() => onStateClick?.(abbr)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onStateClick?.(abbr);
                        }
                      }}
                    />
                  );
                })}

                {/* Labels */}
                {labelMode !== 'blank' &&
                  geographies.map((geo) => {
                    const fips = geo.id;
                    const abbr = FIPS_TO_ABBR[fips];
                    if (!abbr) return null;

                    const name = getStateByAbbr(abbr)?.name ?? abbr;
                    const centroid = geoCentroid(geo);
                    const offset = STATE_LABEL_OFFSETS[abbr];
                    const label = labelMode === 'abbr' ? abbr : name;

                    const fill = 'hsl(var(--foreground))';

                    if (offset) {
                      return (
                        <Annotation
                          key={`label-${abbr}`}
                          subject={centroid}
                          dx={offset[0]}
                          dy={offset[1]}
                          connectorProps={{
                            stroke: 'hsl(var(--muted-foreground))',
                            strokeWidth: 1,
                            strokeLinecap: 'round' as const,
                          }}
                        >
                          <text
                            x={4}
                            textAnchor="start"
                            alignmentBaseline="middle"
                            style={{
                              fontSize: labelMode === 'name' ? 8 : 10,
                              fill,
                              fontFamily: 'Barlow Condensed, sans-serif',
                              fontWeight: 700,
                            }}
                          >
                            {label}
                          </text>
                        </Annotation>
                      );
                    }

                    return (
                      <Marker key={`label-${abbr}`} coordinates={centroid}>
                        <text
                          textAnchor="middle"
                          alignmentBaseline="middle"
                          style={{
                            fontSize: labelMode === 'name' ? 7 : 10,
                            fill,
                            fontFamily: 'Barlow Condensed, sans-serif',
                            fontWeight: 700,
                            pointerEvents: 'none',
                          }}
                        >
                          {label}
                        </text>
                      </Marker>
                    );
                  })}
              </>
            )}
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            className="absolute pointer-events-none z-50 rounded-lg px-3 py-2 text-sm bg-card border border-border shadow-lg"
            style={{ left: tooltip.x + 10, top: tooltip.y - 10 }}
          >
            <div className="font-semibold text-foreground">{getStateByAbbr(tooltip.abbr)?.name ?? tooltip.abbr}</div>
            <div className="font-mono text-xs text-muted-foreground">
              {times[STATE_TIMEZONES[tooltip.abbr]]?.time || '--:--'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
