import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { fetchLiveFlights }        from '../services/opensky';
import { fetchSatellitePositions } from '../services/celestrak';
import { fetchISSPosition }        from '../services/iss';
import { fetchJammingData }        from '../services/gpsjam';
import { getMaritimePositions }    from '../services/maritime';

export const TABS   = ['GLOBAL OPS', 'INTELLIGENCE', 'ARCHIVE', 'SURVEILLANCE'];
export const LAYERS = ['EARTH', 'WEATHER', 'FLIGHTS', 'SAT'];

const Ctx = createContext(null);

export function DashboardProvider({ children }) {
  const [activeTab,      setActiveTab]      = useState('GLOBAL OPS');
  const [activeLayer,    setActiveLayer]    = useState('EARTH');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedSat,    setSelectedSat]    = useState(null);

  // Toggles that control which real-data layers are shown on globe
  const [toggles, setToggles] = useState({
    flights:   true,
    seismic:   false,
    weather:   true,
    sats:      false,
    gpsjam:    false,
    maritime:  false,
    starlink:  false,
    military:  false,
  });

  // Live data states
  const [liveFlights,    setLiveFlights]    = useState([]);
  const [liveStations,   setLiveStations]   = useState([]);  // ISS + CelesTrak stations
  const [liveStarlink,   setLiveStarlink]   = useState([]);
  const [liveMilitary,   setLiveMilitary]   = useState([]);
  const [liveISS,        setLiveISS]        = useState(null);
  const [liveJamming,    setLiveJamming]    = useState([]);
  const [liveMaritime,   setLiveMaritime]   = useState([]);

  // Data source statuses for the HUD
  const [dataStatus, setDataStatus] = useState({
    opensky:   { label: 'OPENSKY',   status: 'INIT', count: 0 },
    celestrak: { label: 'CELESTRAK', status: 'INIT', count: 0 },
    iss:       { label: 'ISS TRACK', status: 'INIT', count: 0 },
    gpsjam:    { label: 'GPS JAM',   status: 'INIT', count: 0 },
    maritime:  { label: 'MARITIME',  status: 'INIT', count: 0 },
  });

  const globeRef = useRef(null);
  const timers   = useRef({});

  const setSource = (key, status, count) =>
    setDataStatus(p => ({ ...p, [key]: { ...p[key], status, count } }));

  // ── OpenSky polling (15s) ─────────────────────────
  const pollFlights = useCallback(async () => {
    setSource('opensky', 'FETCHING', 0);
    const data = await fetchLiveFlights();
    setLiveFlights(data);
    setSource('opensky', data.length ? 'LIVE' : 'ERROR', data.length);
  }, []);

  // ── CelesTrak polling (5min) ──────────────────────
  const pollSatellites = useCallback(async () => {
    setSource('celestrak', 'FETCHING', 0);
    const [stations, starlink, military] = await Promise.all([
      fetchSatellitePositions('stations', 30),
      fetchSatellitePositions('starlink', 150),
      fetchSatellitePositions('military', 80),
    ]);
    setLiveStations(stations);
    setLiveStarlink(starlink);
    setLiveMilitary(military);
    const total = stations.length + starlink.length + military.length;
    setSource('celestrak', total ? 'LIVE' : 'ERROR', total);
  }, []);

  // ── ISS polling (5s) ─────────────────────────────
  const pollISS = useCallback(async () => {
    const pos = await fetchISSPosition();
    if (pos) {
      setLiveISS(pos);
      setSource('iss', 'LIVE', 1);
    } else {
      setSource('iss', 'ERROR', 0);
    }
  }, []);

  // ── GPSJam polling (10min) ────────────────────────
  const pollJamming = useCallback(async () => {
    setSource('gpsjam', 'FETCHING', 0);
    const zones = await fetchJammingData();
    setLiveJamming(zones);
    setSource('gpsjam', zones.length ? 'LIVE' : 'FALLBACK', zones.length);
  }, []);

  // ── Maritime (updates locally every 5s with drift) ──
  const pollMaritime = useCallback(() => {
    const vessels = getMaritimePositions();
    setLiveMaritime(vessels);
    setSource('maritime', 'LIVE', vessels.length);
  }, []);

  useEffect(() => {
    // Initial fetches
    pollFlights();
    pollSatellites();
    pollISS();
    pollJamming();
    pollMaritime();

    // Polling intervals
    timers.current.flights   = setInterval(pollFlights,    15_000);
    timers.current.sats      = setInterval(pollSatellites, 5 * 60_000);
    timers.current.iss       = setInterval(pollISS,        5_000);
    timers.current.jamming   = setInterval(pollJamming,    10 * 60_000);
    timers.current.maritime  = setInterval(pollMaritime,   5_000);

    return () => Object.values(timers.current).forEach(clearInterval);
  }, [pollFlights, pollSatellites, pollISS, pollJamming, pollMaritime]);

  const toggleLayer = useCallback((key) =>
    setToggles(p => ({ ...p, [key]: !p[key] })), []);

  const flyTo = useCallback((lat, lng, alt = 1.5, ms = 2000) => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = false;
      globeRef.current.pointOfView({ lat, lng, altitude: alt }, ms);
    }
  }, []);

  const resetView = useCallback(() => {
    if (globeRef.current) globeRef.current.controls().autoRotate = true;
  }, []);

  return (
    <Ctx.Provider value={{
      activeTab, setActiveTab,
      activeLayer, setActiveLayer,
      toggles, toggleLayer,
      selectedFlight, setSelectedFlight,
      selectedSat, setSelectedSat,
      // Live data
      liveFlights, liveStations, liveStarlink, liveMilitary,
      liveISS, liveJamming, liveMaritime,
      dataStatus,
      globeRef,
      flyTo, resetView,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useDash = () => useContext(Ctx);
