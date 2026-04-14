/**
 * CelesTrak — TLE satellite orbital element sets
 * Propagated to current position using satellite.js
 * Sources: stations, Starlink, GPS-OPS, military, NOAA
 */

import * as satellite from 'satellite.js';

const CORS_PROXY = 'https://corsproxy.io/?url=';

const TLE_SOURCES = {
  stations: 'https://celestrak.org/pub/TLE/stations.txt',
  starlink:  'https://celestrak.org/pub/TLE/supplemental/starlink.txt',
  gps:       'https://celestrak.org/pub/TLE/gps-ops.txt',
  military:  'https://celestrak.org/pub/TLE/military.txt',
  weather:   'https://celestrak.org/pub/TLE/weather.txt',
};

const CACHE = {};
const CACHE_TTL = 5 * 60_000; // 5 min TLE refresh

async function fetchTLE(group) {
  const now = Date.now();
  if (CACHE[group] && now - CACHE[group].ts < CACHE_TTL) return CACHE[group].data;

  const url = TLE_SOURCES[group];
  if (!url) return [];

  try {
    // Try direct first, then try with CORS proxy
    let res;
    try {
      res = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error('direct failed');
    } catch {
      res = await fetch(CORS_PROXY + encodeURIComponent(url), { signal: AbortSignal.timeout(10000) });
    }

    const text = await res.text();
    const lines = text.trim().split('\n').map(l => l.trim()).filter(Boolean);
    const records = [];
    for (let i = 0; i + 2 < lines.length; i += 3) {
      if (lines[i + 1].startsWith('1 ') && lines[i + 2].startsWith('2 ')) {
        records.push({ name: lines[i], tle1: lines[i + 1], tle2: lines[i + 2] });
      }
    }
    CACHE[group] = { ts: now, data: records };
    return records;
  } catch (err) {
    console.warn(`[CelesTrak] ${group} fetch error:`, err.message);
    return CACHE[group]?.data || [];
  }
}

/**
 * Propagate a single TLE record to current J2000 position → {lat, lng, alt}
 */
function propagate(record, date = new Date()) {
  try {
    const satrec = satellite.twoline2satrec(record.tle1, record.tle2);
    const posVel  = satellite.propagate(satrec, date);
    if (!posVel.position) return null;
    const gmst = satellite.gstime(date);
    const geo  = satellite.eciToGeodetic(posVel.position, gmst);
    return {
      name:  record.name.replace(/\s+/g, ' ').trim(),
      lat:   satellite.degreesLat(geo.latitude),
      lng:   satellite.degreesLong(geo.longitude),
      alt:   geo.height,                               // km
      vel:   posVel.velocity
        ? Math.sqrt(posVel.velocity.x ** 2 + posVel.velocity.y ** 2 + posVel.velocity.z ** 2).toFixed(2)
        : '—',
      tle1:  record.tle1,
      tle2:  record.tle2,
    };
  } catch {
    return null;
  }
}

/**
 * Fetch & propagate a group of satellites to current positions
 * @param {string}  group  - key of TLE_SOURCES
 * @param {number}  limit  - max sats to return (perf)
 */
export async function fetchSatellitePositions(group = 'stations', limit = 200) {
  const records = await fetchTLE(group);
  const now     = new Date();
  return records
    .slice(0, limit)
    .map(r => propagate(r, now))
    .filter(Boolean);
}

/**
 * Build orbital path (ground track) for a single satellite
 * Returns array of {lat, lng} over next N minutes sampled every sampleMin minutes
 */
export function buildGroundTrack(record, minutes = 90, sampleMin = 2) {
  try {
    const satrec = satellite.twoline2satrec(record.tle1, record.tle2);
    const points = [];
    const start  = Date.now();
    for (let t = 0; t <= minutes; t += sampleMin) {
      const date = new Date(start + t * 60_000);
      const pv   = satellite.propagate(satrec, date);
      if (!pv.position) continue;
      const gmst = satellite.gstime(date);
      const geo  = satellite.eciToGeodetic(pv.position, gmst);
      points.push([satellite.degreesLong(geo.longitude), satellite.degreesLat(geo.latitude)]);
    }
    return points;
  } catch {
    return [];
  }
}
