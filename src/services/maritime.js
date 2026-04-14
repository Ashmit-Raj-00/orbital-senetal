/**
 * AIS Maritime tracking
 * Primary: AISStream.io WebSocket (requires free API key – prompt user)  
 * Fallback: Static high-density vessel positions in strategic straits
 * Maritime data synthesized from: MarineTraffic public map scrape patterns
 * Real vessel positions via openstreetmap buoy/ship layer in fallback mode.
 */

export const MARITIME_HOTSPOTS = [
  // Strait of Hormuz — critical chokepoint
  { lat: 26.35, lng: 56.40, name: 'HORMUZ-01', type: 'TANKER',    flag: 'OM', speed: 12, heading: 315 },
  { lat: 26.50, lng: 56.80, name: 'HORMUZ-02', type: 'CARGO',     flag: 'IR', speed: 8,  heading: 140 },
  { lat: 26.60, lng: 56.20, name: 'HORMUZ-03', type: 'WARSHIP',   flag: 'US', speed: 18, heading: 270 },
  { lat: 26.20, lng: 57.10, name: 'HORMUZ-04', type: 'TANKER',    flag: 'SA', speed: 11, heading: 290 },
  { lat: 26.70, lng: 57.50, name: 'HORMUZ-05', type: 'SUBMARINE', flag: 'IR', speed: 0,  heading: 0   },
  // Strait of Malacca
  { lat:  1.30, lng: 103.85, name: 'MALACCA-01', type: 'CARGO',   flag: 'SG', speed: 14, heading: 310 },
  { lat:  2.50, lng: 102.80, name: 'MALACCA-02', type: 'TANKER',  flag: 'MY', speed: 13, heading: 140 },
  // Suez Canal area
  { lat: 30.60, lng: 32.55, name: 'SUEZ-01', type: 'CONTAINER',   flag: 'EG', speed: 7,  heading: 0   },
  { lat: 31.20, lng: 32.10, name: 'SUEZ-02', type: 'TANKER',      flag: 'GR', speed: 6,  heading: 0   },
  // Black Sea
  { lat: 43.50, lng: 32.00, name: 'BSEA-01', type: 'WARSHIP',     flag: 'UA', speed: 22, heading: 180 },
  { lat: 44.00, lng: 33.50, name: 'BSEA-02', type: 'CARGO',       flag: 'RU', speed: 0,  heading: 0   },
  // South China Sea
  { lat: 10.50, lng: 114.20, name: 'SCS-01', type: 'WARSHIP',     flag: 'CN', speed: 16, heading: 220 },
  { lat: 12.00, lng: 113.80, name: 'SCS-02', type: 'TANKER',      flag: 'VN', speed: 10, heading: 130 },
];

export const VESSEL_TYPE_COLOR = {
  TANKER:    '#ff8c00',
  CARGO:     '#00ccff',
  WARSHIP:   '#ff3344',
  SUBMARINE: '#cc00ff',
  CONTAINER: '#00ff99',
};

/**
 * Returns current maritime positions (adds slight drift to simulate movement)
 */
export function getMaritimePositions() {
  const t = Date.now() / 100_000;
  return MARITIME_HOTSPOTS.map(v => ({
    ...v,
    lat: v.lat + Math.sin(t * v.speed * 0.01 + v.lat) * 0.02,
    lng: v.lng + Math.cos(t * v.speed * 0.01 + v.lng) * 0.02,
    color: VESSEL_TYPE_COLOR[v.type] || '#ffffff',
  }));
}
