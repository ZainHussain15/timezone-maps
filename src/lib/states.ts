export interface StateInfo {
  name: string;
  abbr: string;
  capital: string;
  fips: string;
}

export const STATES: StateInfo[] = [
  { name: 'Alabama', abbr: 'AL', capital: 'Montgomery', fips: '01' },
  { name: 'Alaska', abbr: 'AK', capital: 'Juneau', fips: '02' },
  { name: 'Arizona', abbr: 'AZ', capital: 'Phoenix', fips: '04' },
  { name: 'Arkansas', abbr: 'AR', capital: 'Little Rock', fips: '05' },
  { name: 'California', abbr: 'CA', capital: 'Sacramento', fips: '06' },
  { name: 'Colorado', abbr: 'CO', capital: 'Denver', fips: '08' },
  { name: 'Connecticut', abbr: 'CT', capital: 'Hartford', fips: '09' },
  { name: 'Delaware', abbr: 'DE', capital: 'Dover', fips: '10' },
  { name: 'Florida', abbr: 'FL', capital: 'Tallahassee', fips: '12' },
  { name: 'Georgia', abbr: 'GA', capital: 'Atlanta', fips: '13' },
  { name: 'Hawaii', abbr: 'HI', capital: 'Honolulu', fips: '15' },
  { name: 'Idaho', abbr: 'ID', capital: 'Boise', fips: '16' },
  { name: 'Illinois', abbr: 'IL', capital: 'Springfield', fips: '17' },
  { name: 'Indiana', abbr: 'IN', capital: 'Indianapolis', fips: '18' },
  { name: 'Iowa', abbr: 'IA', capital: 'Des Moines', fips: '19' },
  { name: 'Kansas', abbr: 'KS', capital: 'Topeka', fips: '20' },
  { name: 'Kentucky', abbr: 'KY', capital: 'Frankfort', fips: '21' },
  { name: 'Louisiana', abbr: 'LA', capital: 'Baton Rouge', fips: '22' },
  { name: 'Maine', abbr: 'ME', capital: 'Augusta', fips: '23' },
  { name: 'Maryland', abbr: 'MD', capital: 'Annapolis', fips: '24' },
  { name: 'Massachusetts', abbr: 'MA', capital: 'Boston', fips: '25' },
  { name: 'Michigan', abbr: 'MI', capital: 'Lansing', fips: '26' },
  { name: 'Minnesota', abbr: 'MN', capital: 'Saint Paul', fips: '27' },
  { name: 'Mississippi', abbr: 'MS', capital: 'Jackson', fips: '28' },
  { name: 'Missouri', abbr: 'MO', capital: 'Jefferson City', fips: '29' },
  { name: 'Montana', abbr: 'MT', capital: 'Helena', fips: '30' },
  { name: 'Nebraska', abbr: 'NE', capital: 'Lincoln', fips: '31' },
  { name: 'Nevada', abbr: 'NV', capital: 'Carson City', fips: '32' },
  { name: 'New Hampshire', abbr: 'NH', capital: 'Concord', fips: '33' },
  { name: 'New Jersey', abbr: 'NJ', capital: 'Trenton', fips: '34' },
  { name: 'New Mexico', abbr: 'NM', capital: 'Santa Fe', fips: '35' },
  { name: 'New York', abbr: 'NY', capital: 'Albany', fips: '36' },
  { name: 'North Carolina', abbr: 'NC', capital: 'Raleigh', fips: '37' },
  { name: 'North Dakota', abbr: 'ND', capital: 'Bismarck', fips: '38' },
  { name: 'Ohio', abbr: 'OH', capital: 'Columbus', fips: '39' },
  { name: 'Oklahoma', abbr: 'OK', capital: 'Oklahoma City', fips: '40' },
  { name: 'Oregon', abbr: 'OR', capital: 'Salem', fips: '41' },
  { name: 'Pennsylvania', abbr: 'PA', capital: 'Harrisburg', fips: '42' },
  { name: 'Rhode Island', abbr: 'RI', capital: 'Providence', fips: '44' },
  { name: 'South Carolina', abbr: 'SC', capital: 'Columbia', fips: '45' },
  { name: 'South Dakota', abbr: 'SD', capital: 'Pierre', fips: '46' },
  { name: 'Tennessee', abbr: 'TN', capital: 'Nashville', fips: '47' },
  { name: 'Texas', abbr: 'TX', capital: 'Austin', fips: '48' },
  { name: 'Utah', abbr: 'UT', capital: 'Salt Lake City', fips: '49' },
  { name: 'Vermont', abbr: 'VT', capital: 'Montpelier', fips: '50' },
  { name: 'Virginia', abbr: 'VA', capital: 'Richmond', fips: '51' },
  { name: 'Washington', abbr: 'WA', capital: 'Olympia', fips: '53' },
  { name: 'West Virginia', abbr: 'WV', capital: 'Charleston', fips: '54' },
  { name: 'Wisconsin', abbr: 'WI', capital: 'Madison', fips: '55' },
  { name: 'Wyoming', abbr: 'WY', capital: 'Cheyenne', fips: '56' },
  { name: 'District of Columbia', abbr: 'DC', capital: 'Washington', fips: '11' },
];

export const FIPS_TO_ABBR: Record<string, string> = {};
export const FIPS_TO_NAME: Record<string, string> = {};
STATES.forEach(s => {
  FIPS_TO_ABBR[s.fips] = s.abbr;
  FIPS_TO_NAME[s.fips] = s.name;
});

export function getStateByAbbr(abbr: string): StateInfo | undefined {
  return STATES.find(s => s.abbr === abbr);
}
