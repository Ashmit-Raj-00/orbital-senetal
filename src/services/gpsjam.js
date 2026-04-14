/**
 * GPS Jamming overlay
 * GPSJam.org publishes daily GeoJSON grids of interference probability
 * URL: https://gpsjam.org/api/jam?z=3&date=YYYY-MM-DD
 * Data sourced from ADS-B reports of GPS/GNSS anomalies collected
 * by OpenSky / ADS-B Exchange contributors.
 */

const GPSJAM_API = 'https://gpsjam.org/api/jam?z=3';

let _jamCache = null;
let _jamTs    = 0;
const JAM_TTL = 10 * 60_000; // 10 min

/** Known active jamming hotspots (static fallback / always shown) */
export const KNOWN_JAM_ZONES = [
  { lat: 33.31, lng: 44.42, label: 'BAGHDAD IQ',         level: 'HIGH' },
  { lat: 31.77, lng: 35.21, label: 'JERUSALEM IL',        level: 'CRITICAL' },
  { lat: 33.89, lng: 35.50, label: 'BEIRUT LB',           level: 'HIGH' },
  { lat: 60.01, lng: 24.88, label: 'HELSINKI FI',         level: 'MEDIUM' },
  { lat: 55.75, lng: 37.62, label: 'MOSCOW RU',           level: 'HIGH' },
  { lat: 36.20, lng: 37.16, label: 'ALEPPO SY',           level: 'HIGH' },
  { lat: 43.00, lng: 41.00, label: 'CAUCASUS GE',         level: 'MEDIUM' },
  { lat: 48.00, lng: 38.00, label: 'DONBAS UA',           level: 'CRITICAL' },
  { lat: 35.18, lng: 33.36, label: 'NICOSIA CY',          level: 'MEDIUM' },
  { lat: 59.43, lng: 24.74, label: 'TALLINN EE',          level: 'MEDIUM' },
];

const LEVEL_COLOR = {
  CRITICAL: '#ff1a2e',
  HIGH:     '#ff6600',
  MEDIUM:   '#ffbb00',
  LOW:      '#99ff00',
};

/**
 * Try to fetch live jam data from GPSJam, fall back to KNOWN_JAM_ZONES
 * Returns array of { lat, lng, level, label, color }
 */
export async function fetchJammingData() {
  const now = Date.now();
  if (_jamCache && now - _jamTs < JAM_TTL) return _jamCache;

  // Build today's date
  const today = new Date().toISOString().split('T')[0];

  try {
    const url = `${GPSJAM_API}&date=${today}`;
    const res  = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();

    // GPSJam returns { type:'FeatureCollection', features:[...] }
    const zones = (json.features || [])
      .filter(f => f.properties?.jam >= 0.3)
      .map(f => {
        const coords = f.geometry?.coordinates;
        const prob   = f.properties.jam;
        // Polygon centroid approx: first ring first point
        const ring   = coords?.[0];
        if (!ring || !ring.length) return null;
        const lng = ring.reduce((s, p) => s + p[0], 0) / ring.length;
        const lat = ring.reduce((s, p) => s + p[1], 0) / ring.length;
        const level = prob >= 0.8 ? 'CRITICAL' : prob >= 0.6 ? 'HIGH' : prob >= 0.4 ? 'MEDIUM' : 'LOW';
        return { lat, lng, level, label: `JAM P=${(prob * 100).toFixed(0)}%`, color: LEVEL_COLOR[level] };
      })
      .filter(Boolean)
      .slice(0, 600); // limit

    _jamCache = zones.length > 0 ? zones : fallback();
    _jamTs    = now;
    return _jamCache;
  } catch (err) {
    console.warn('[GPSJam] API fetch error:', err.message, '— using fallback zones');
    return fallback();
  }
}

function fallback() {
  return KNOWN_JAM_ZONES.map(z => ({ ...z, color: LEVEL_COLOR[z.level] }));
}
