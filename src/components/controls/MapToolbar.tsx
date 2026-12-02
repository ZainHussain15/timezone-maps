import { motion } from 'framer-motion';

type LabelMode = 'name' | 'abbr' | 'blank';

interface MapToolbarProps {
  labelMode: LabelMode;
  setLabelMode: (m: LabelMode) => void;
  format: '12' | '24';
  setFormat: (f: '12' | '24') => void;
  search: string;
  setSearch: (s: string) => void;
  showSearch?: boolean;
}

const tabs: { value: LabelMode; label: string }[] = [
  { value: 'name', label: 'Name' },
  { value: 'abbr', label: 'Abbr' },
  { value: 'blank', label: 'Blank' },
];

export default function MapToolbar({
  labelMode, setLabelMode, format, setFormat, search, setSearch, showSearch = true,
}: MapToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Label mode tabs */}
      <div className="glass-card rounded-lg flex p-1 gap-0.5">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setLabelMode(tab.value)}
            className={`relative px-4 py-2 text-base rounded-md transition-colors focus-ring ${
              labelMode === tab.value
                ? 'text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {labelMode === tab.value && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 bg-primary rounded-md"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 12/24hr toggle */}
      <div className="glass-card rounded-lg flex p-1 gap-0.5">
        {(['12', '24'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            className={`relative px-4 py-2 text-base rounded-md transition-colors focus-ring ${
              format === f
                ? 'text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {format === f && (
              <motion.div
                layoutId="format-bg"
                className="absolute inset-0 bg-primary rounded-md"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{f}HR</span>
          </button>
        ))}
      </div>

      {/* Search */}
      {showSearch && (
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search state or city..."
            className="w-full glass-card rounded-xl px-4 py-3 text-base bg-transparent text-foreground placeholder:text-muted-foreground focus-ring"
          />
        </div>
      )}
    </div>
  );
}
