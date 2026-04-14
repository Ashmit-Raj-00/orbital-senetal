/**
 * OpenSky Network — Real-time ADS-B aircraft positions
 * Endpoint: https://opensky-network.org/api/states/all
 * ~7,000+ live aircraft, no API key required, rate: 10req/10s anon
 */

const OPENSKY_URL = 'https://opensky-network.org/api/states/all';

let _cache = null;
let _cacheTime = 0;
const CACHE_TTL = 15_000; // 15s

export async function fetchLiveFlights(boundingBox = null) {
  const now = Date.now();
  if (_cache && now - _cacheTime < CACHE_TTL) return _cache;

  try {
    let url = OPENSKY_URL;
    if (boundingBox) {
      const { lamin, lomin, lamax, lomax } = boundingBox;
      url += `?lamin=${lamin}&lomin=${lomin}&lamax=${lamax}&lomax=${lomax}`;
    }
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`OpenSky HTTP ${res.status}`);
    const json = await res.json();

    _cache = (json.states || [])
      .filter(s => s[5] != null && s[6] != null && !s[8]) // has position & airborne
      .map(s => ({
        icao24:   s[0],
        callsign: (s[1] || '').trim() || s[0].toUpperCase(),
        country:  s[2],
        lng:      s[5],
        lat:      s[6],
        altitude: s[7]  ? Math.round(s[7] * 3.28084) : 0,  // m → ft
        velocity: s[9]  ? Math.round(s[9] * 1.94384) : 0,  // m/s → kts
        heading:  s[10] ? Math.round(s[10]) : 0,
        vertRate: s[11] ? Math.round(s[11] * 196.85) : 0,  // m/s → fpm
        squawk:   s[14] || '----',
        source:   'opensky',
      }));
    _cacheTime = now;
    return _cache;
  } catch (err) {
    console.warn('[OpenSky] fetch error:', err.message);
    return _cache || [];
  }
}
