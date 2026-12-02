export const STATE_TIMEZONES: Record<string, string> = {
  AL: 'America/Chicago', AK: 'America/Anchorage', AZ: 'America/Phoenix',
  AR: 'America/Chicago', CA: 'America/Los_Angeles', CO: 'America/Denver',
  CT: 'America/New_York', DE: 'America/New_York', FL: 'America/New_York',
  GA: 'America/New_York', HI: 'Pacific/Honolulu', ID: 'America/Boise',
  IL: 'America/Chicago', IN: 'America/Indiana/Indianapolis', IA: 'America/Chicago',
  KS: 'America/Chicago', KY: 'America/New_York', LA: 'America/Chicago',
  ME: 'America/New_York', MD: 'America/New_York', MA: 'America/New_York',
  MI: 'America/Detroit', MN: 'America/Chicago', MS: 'America/Chicago',
  MO: 'America/Chicago', MT: 'America/Denver', NE: 'America/Chicago',
  NV: 'America/Los_Angeles', NH: 'America/New_York', NJ: 'America/New_York',
  NM: 'America/Denver', NY: 'America/New_York', NC: 'America/New_York',
  ND: 'America/Chicago', OH: 'America/New_York', OK: 'America/Chicago',
  OR: 'America/Los_Angeles', PA: 'America/New_York', RI: 'America/New_York',
  SC: 'America/New_York', SD: 'America/Chicago', TN: 'America/Chicago',
  TX: 'America/Chicago', UT: 'America/Denver', VT: 'America/New_York',
  VA: 'America/New_York', WA: 'America/Los_Angeles', WV: 'America/New_York',
  WI: 'America/Chicago', WY: 'America/Denver', DC: 'America/New_York',
  PR: 'America/Puerto_Rico',
};

export const TIMEZONE_ZONE_NAME: Record<string, string> = {
  'America/Los_Angeles': 'pacific',
  'America/Denver': 'mountain',
  'America/Phoenix': 'mountain',
  'America/Boise': 'mountain',
  'America/Chicago': 'central',
  'America/New_York': 'eastern',
  'America/Detroit': 'eastern',
  'America/Indiana/Indianapolis': 'eastern',
  'America/Anchorage': 'alaska',
  'Pacific/Honolulu': 'hawaii',
  'America/Puerto_Rico': 'eastern',
};

export type ZoneName = 'pacific' | 'mountain' | 'central' | 'eastern' | 'alaska' | 'hawaii';

export const ZONE_COLORS: Record<ZoneName, string> = {
  pacific: 'tz-pacific',
  mountain: 'tz-mountain',
  central: 'tz-central',
  eastern: 'tz-eastern',
  alaska: 'tz-alaska',
  hawaii: 'tz-hawaii',
};

export const ZONE_HEX: Record<ZoneName, string> = {
  pacific: '#6366F1',
  mountain: '#F59E0B',
  central: '#10B981',
  eastern: '#EF4444',
  alaska: '#8B5CF6',
  hawaii: '#EC4899',
};

export const ZONE_DISPLAY: Record<ZoneName, { label: string; city: string; tz: string }> = {
  pacific: { label: 'Pacific', city: 'Los Angeles', tz: 'America/Los_Angeles' },
  mountain: { label: 'Mountain', city: 'Denver', tz: 'America/Denver' },
  central: { label: 'Central', city: 'Chicago', tz: 'America/Chicago' },
  eastern: { label: 'Eastern', city: 'New York', tz: 'America/New_York' },
  alaska: { label: 'Alaska', city: 'Anchorage', tz: 'America/Anchorage' },
  hawaii: { label: 'Hawaii', city: 'Honolulu', tz: 'Pacific/Honolulu' },
};

export function getZoneName(tz: string): ZoneName {
  return (TIMEZONE_ZONE_NAME[tz] || 'eastern') as ZoneName;
}
