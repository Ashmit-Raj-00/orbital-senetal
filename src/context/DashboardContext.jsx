import React, { createContext, useContext, useState, useCallback } from 'react';

export const TABS = ['GLOBAL OPS', 'INTELLIGENCE', 'ARCHIVE', 'SURVEILLANCE'];
export const LAYERS = ['EARTH', 'WEATHER', 'FLIGHTS', 'SAT'];

const Ctx = createContext(null);

export function DashboardProvider({ children }) {
  const [activeTab,     setActiveTab]     = useState('GLOBAL OPS');
  const [activeLayer,   setActiveLayer]   = useState('EARTH');
  const [timelineMode,  setTimelineMode]  = useState('LIVE');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedSat,    setSelectedSat]    = useState(null);
  const [toggles, setToggles] = useState({
    flights: true,
    seismic: false,
    weather: true,
    sats:    false,
    tracks:  false,
  });

  const globeRef = React.useRef(null);

  const toggleLayer = useCallback((key) => {
    setToggles(p => ({ ...p, [key]: !p[key] }));
  }, []);

  const flyTo = useCallback((lat, lng, alt = 1.5, duration = 2000) => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = false;
      globeRef.current.pointOfView({ lat, lng, altitude: alt }, duration);
    }
  }, []);

  const resetView = useCallback(() => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
    }
  }, []);

  return (
    <Ctx.Provider value={{
      activeTab, setActiveTab,
      activeLayer, setActiveLayer,
      timelineMode, setTimelineMode,
      toggles, toggleLayer,
      selectedFlight, setSelectedFlight,
      selectedSat, setSelectedSat,
      globeRef,
      flyTo, resetView,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useDash = () => useContext(Ctx);
