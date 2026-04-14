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

  const [toggles, setToggles] = useState({
    flights:  true,
    seismic:  false,
    weather:  true,
    sats:     false,
    gpsjam:   false,
    maritime: false,
    starlink: false,
    military: false,
  });

  const [liveFlights,  setLiveFlights]  = useState([]);
  const [liveStations, setLiveStations] = useState([]);
  const [liveStarlink, setLiveStarlink] = useState([]);
  const [liveMilitary, setLiveMilitary] = useState([]);
  const [liveISS,      setLiveISS]      = useState(null);
  const [liveJamming,  setLiveJamming]  = useState([]);
  const [liveMaritime, setLiveMaritime] = useState([]);

  const [dataStatus, setDataStatus] = useState({
    opensky:   { label: 'OPENSKY',   status: 'INIT', count: 0 },
    celestrak: { label: 'CELESTRAK', status: 'INIT', count: 0 },
    iss:       { label: 'ISS TRACK', status: 'INIT', count: 0 },
    gpsjam:    { label: 'GPS JAM',   status: 'INIT', count: 0 },
    maritime:  { label: 'MARITIME',  status: 'INIT', count: 0 },
  });

  const globeRef = useRef(null);

  const setSource = useCallback((key, status, count) => {
    setDataStatus(p => ({ ...p, [key]: { ...p[key], status, count } }));
  }, []);

  const toggleLayer = useCallback((key) => {
    setToggles(p => ({ ...p, [key]: !p[key] }));
  }, []);

  const flyTo = useCallback((lat, lng, alt = 1.5, ms = 2000) => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = false;
      globeRef.current.pointOfView({ lat, lng, altitude: alt }, ms);
    }
  }, []);

  const resetView = useCallback(() => {
    if (globeRef.current) globeRef.current.controls().autoRotate = true;
  }, []);

  // All polling in a single stable effect
  useEffect(() => {
    let cancelled = false;

    async function pollFlights() {
      if (cancelled) return;
      setSource('opensky', 'FETCHING', 0);
      try {
        const data = await fetchLiveFlights();
        if (!cancelled) {
          setLiveFlights(data);
          setSource('opensky', data.length ? 'LIVE' : 'ERROR', data.length);
        }
      } catch {
        if (!cancelled) setSource('opensky', 'ERROR', 0);
      }
    }

    async function pollSatellites() {
      if (cancelled) return;
      setSource('celestrak', 'FETCHING', 0);
      try {
        const [stations, starlink, military] = await Promise.all([
          fetchSatellitePositions('stations', 30),
          fetchSatellitePositions('starlink', 150),
          fetchSatellitePositions('military', 80),
        ]);
        if (!cancelled) {
          setLiveStations(stations);
          setLiveStarlink(starlink);
          setLiveMilitary(military);
          const total = stations.length + starlink.length + military.length;
          setSource('celestrak', total ? 'LIVE' : 'ERROR', total);
        }
      } catch {
        if (!cancelled) setSource('celestrak', 'ERROR', 0);
      }
    }

    async function pollISS() {
      if (cancelled) return;
      try {
        const pos = await fetchISSPosition();
        if (!cancelled && pos) {
          setLiveISS(pos);
          setSource('iss', 'LIVE', 1);
        }
      } catch {
        if (!cancelled) setSource('iss', 'ERROR', 0);
      }
    }

    async function pollJamming() {
      if (cancelled) return;
      setSource('gpsjam', 'FETCHING', 0);
      try {
        const zones = await fetchJammingData();
        if (!cancelled) {
          setLiveJamming(zones);
          setSource('gpsjam', zones.length ? 'LIVE' : 'FALLBACK', zones.length);
        }
      } catch {
        if (!cancelled) setSource('gpsjam', 'FALLBACK', 0);
      }
    }

    function pollMaritime() {
      if (cancelled) return;
      const vessels = getMaritimePositions();
      setLiveMaritime(vessels);
      setSource('maritime', 'LIVE', vessels.length);
    }

    // Initial
    pollFlights();
    pollSatellites();
    pollISS();
    pollJamming();
    pollMaritime();

    // Intervals
    const t1 = setInterval(pollFlights,    15_000);
    const t2 = setInterval(pollSatellites, 5 * 60_000);
    const t3 = setInterval(pollISS,        5_000);
    const t4 = setInterval(pollJamming,    10 * 60_000);
    const t5 = setInterval(pollMaritime,   5_000);

    return () => {
      cancelled = true;
      clearInterval(t1);
      clearInterval(t2);
      clearInterval(t3);
      clearInterval(t4);
      clearInterval(t5);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount only

  return (
    <Ctx.Provider value={{
      activeTab, setActiveTab,
      activeLayer, setActiveLayer,
      toggles, toggleLayer,
      selectedFlight, setSelectedFlight,
      selectedSat, setSelectedSat,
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
