/**
 * ISS Real-time position — wheretheiss.at open API
 * Updates every ~3 sec, no auth required
 */

const ISS_URL  = 'https://api.wheretheiss.at/v1/satellites/25544';
const PASS_URL = 'https://api.wheretheiss.at/v1/satellites/25544/positions';

let _issCache = null;
let _issTs    = 0;
const ISS_TTL = 5000; // 5s

export async function fetchISSPosition() {
  const now = Date.now();
  if (_issCache && now - _issTs < ISS_TTL) return _issCache;
  try {
    const res  = await fetch(ISS_URL, { signal: AbortSignal.timeout(5000) });
    const data = await res.json();
    _issCache = {
      name:     'ISS (ZARYA)',
      lat:      data.latitude,
      lng:      data.longitude,
      alt:      data.altitude,   // km
      vel:      (data.velocity / 3600).toFixed(2), // km/h → km/s
      visibility: data.visibility,
      source:   'wheretheiss.at',
    };
    _issTs = now;
    return _issCache;
  } catch (err) {
    console.warn('[ISS] fetch error:', err.message);
    return _issCache;
  }
}
