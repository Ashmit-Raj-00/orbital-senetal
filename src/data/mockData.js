// Simulated real-world data generators

export const FLIGHTS = [
  { id: 'AA2402', from: 'LHR', fromCity: 'LONDON',   to: 'JFK', toCity: 'NEW YORK', alt: 34000, spd: 542, squawk: '7244', vr: '+120', type: 'AIRBUS A350-1000', reg: 'G-XWBB', lat: 51.5,  lng: -10,  status: 'EN-ROUTE', heading: 274 },
  { id: 'SQ321',  from: 'SIN', fromCity: 'SINGAPORE', to: 'LHR', toCity: 'LONDON',   alt: 37000, spd: 561, squawk: '3311', vr: '0',    type: 'BOEING 777-300ER', reg: '9V-SWE', lat: 10.0,  lng: 68.0,  status: 'EN-ROUTE', heading: 310 },
  { id: 'EK201',  from: 'DXB', fromCity: 'DUBAI',     to: 'LAX', toCity: 'LOS ANGELES', alt: 39000, spd: 580, squawk: '4422', vr: '-40', type: 'AIRBUS A380-800', reg: 'A6-EUQ', lat: 26.0,  lng: 55.0,  status: 'EN-ROUTE', heading: 58  },
  { id: 'QF002',  from: 'SYD', fromCity: 'SYDNEY',   to: 'DAL', toCity: 'DALLAS',    alt: 41000, spd: 555, squawk: '6100', vr: '0',    type: 'BOEING 787-9',    reg: 'VH-ZNA', lat: -20.0, lng: 140.0, status: 'EN-ROUTE', heading: 45  },
  { id: 'BA178',  from: 'ORD', fromCity: 'CHICAGO',  to: 'LHR', toCity: 'LONDON',    alt: 36000, spd: 548, squawk: '5520', vr: '+60',  type: 'BOEING 777-200ER', reg: 'G-RAES', lat: 58.0,  lng: -32.0, status: 'EN-ROUTE', heading: 82  },
];

export const SATELLITES = [
  { id: 'SL-4182', name: 'STARLINK', orbit: 'LEO', inc: '53.2°', alt: 549.2, vel: 7.67, status: 'OPERATIONAL', uplink: 99.2, lat: 45.0,  lng: -120.0 },
  { id: 'NOAA-21', name: 'NOAA',     orbit: 'PLEO', inc: '98.7°', alt: 824.0, vel: 7.38, status: 'OPERATIONAL', uplink: 97.4, lat: -30.0, lng: 80.0  },
  { id: 'ISS',     name: 'ISS',      orbit: 'LEO',  inc: '51.6°', alt: 421.0, vel: 7.66, status: 'CREWED',      uplink: 100,  lat: 28.0,  lng: 15.0  },
  { id: 'GPS-IIF-7', name: 'GPS-II', orbit: 'MEO', inc: '55.0°', alt: 20200, vel: 3.87, status: 'OPERATIONAL', uplink: 98.8, lat: 12.0,  lng: -70.0 },
];

export const CONSTELLATIONS = [
  { name: 'STARLINK',  count: 1820, color: '#00ff66' },
  { name: 'GPS-II',    count: 31,   color: '#00e5ff' },
  { name: 'GLONASS',   count: 24,   color: '#00e5ff' },
  { name: 'ONEWEB',    count: 358,  color: '#7da1c4' },
  { name: 'BEIDOU',    count: 45,   color: '#7da1c4' },
];

export const ALERTS = [
  { id: 'A001', level: 'red',   title: 'SEISMIC EVENT DETECTED', msg: 'Magnitude 4.2 near Tokyo Sector. Monitoring tsunami risk.', lat: 35.68, lng: 139.69, ts: '14:22:01' },
  { id: 'A002', level: 'amber', title: 'AIRSPACE CLOSURE',       msg: 'FIR Delhi sector closed 14:00-18:00 UTC. Military exercise.', lat: 28.61, lng: 77.20,  ts: '14:18:44' },
  { id: 'A003', level: 'cyan',  title: 'ORBITAL TRANSIT',        msg: 'ISS pass over EU-WEST at 22:45 UTC. 5m visibility window.',  lat: 51.50, lng: -0.12,  ts: '14:10:12' },
  { id: 'A004', level: 'amber', title: 'SOLAR FLARE — CLASS X2', msg: 'Disruption to HF comms expected. Switch to backup bands.',   lat: 0,     lng: 0,      ts: '13:55:30' },
];

export const INTEL_FEED = [
  { ts: '14:22:01', msg: 'SIGNAL ACQUIRED: GALAXY-15',        level: 'cyan'  },
  { ts: '14:22:05', msg: 'DE-ORBIT BURN COMPLETE: SOYUZ-MS',  level: 'white' },
  { ts: '14:22:09', msg: 'COLLISION ALERT: DEBRIS-X02',        level: 'red'   },
  { ts: '14:22:12', msg: 'SOLAR ARRAY DEPLOYMENT: NOAA-21',   level: 'green' },
  { ts: '14:23:01', msg: 'TLE UPDATE PUSHED — 1,820 OBJECTS', level: 'white' },
  { ts: '14:23:18', msg: 'DOWNLINK LOCK: CAPELLA-1A',          level: 'cyan'  },
  { ts: '14:23:44', msg: 'SEISMIC THERMAL ANOMALY: TOKYO',    level: 'amber' },
];

export const ARCHIVE_RECORDS = [
  { id: 'OPS-4117', date: '2026-02-12', op: 'FLIR SCAN — US CAPITOL',  status: 'ARCHIVED', size: '4.2 GB' },
  { id: 'OPS-4176', date: '2026-02-28', op: 'GLOBAL FLIGHT DENSITY',   status: 'INDEXED',  size: '1.7 GB' },
  { id: 'OPS-4179', date: '2026-03-01', op: 'PANOPTIC — PALM JUMEIRAH', status: 'ARCHIVED', size: '7.8 GB' },
  { id: 'OPS-4203', date: '2026-03-14', op: 'SEISMIC EVENT LOG — JP',  status: 'INDEXED',  size: '0.6 GB' },
  { id: 'OPS-4251', date: '2026-04-02', op: 'CYCLONE TRACK — PACIFIC', status: 'INDEXED',  size: '2.1 GB' },
];

export const WEATHER_REGIONS = [
  { name: 'NORTH AMERICA', temp: '+12°C', wind: '34 KTS', humidity: '62%', condition: 'CLEAR' },
  { name: 'EUROPE',        temp: '+8°C',  wind: '22 KTS', humidity: '71%', condition: 'OVERCAST' },
  { name: 'ASIA-PACIFIC',  temp: '+28°C', wind: '15 KTS', humidity: '85%', condition: 'TROPICAL' },
  { name: 'MIDDLE EAST',   temp: '+38°C', wind: '8 KTS',  humidity: '20%', condition: 'DESERT' },
];

export const SIGNAL_BARS = [82, 55, 91, 38, 74, 28, 94, 100, 78, 90, 65, 44];

export const generateArcs = (flights, active) => active ? flights.map(f => ({
  startLat: f.lat, startLng: f.lng,
  endLat: f.lat + (Math.random() - 0.5) * 40,
  endLng: f.lng + (Math.random() - 0.5) * 60,
  color: '#00e5ff'
})) : [];

export const generateSatPoints = (sats, count = 200) => [
  ...sats.map(s => ({ lat: s.lat, lng: s.lng, size: 0.5, altitude: 0.3, color: '#00ff66' })),
  ...[...Array(count - sats.length)].map(() => ({
    lat: (Math.random() - 0.5) * 160,
    lng: (Math.random() - 0.5) * 360,
    size: Math.random() * 0.3 + 0.15,
    altitude: Math.random() * 0.4 + 0.1,
    color: '#00ff66'
  }))
];

export const generateSeismicPoints = () => [
  { lat: 35.68, lng: 139.69, size: 0.8, altitude: 0.02, color: '#ff3344' },
  { lat: 38.12, lng: 142.87, size: 0.5, altitude: 0.02, color: '#ff3344' },
  ...[...Array(6)].map(() => ({
    lat: (Math.random() - 0.5) * 80,
    lng: (Math.random() - 0.5) * 360,
    size: Math.random() * 0.5 + 0.3,
    altitude: 0.02, color: '#ff3344'
  }))
];
