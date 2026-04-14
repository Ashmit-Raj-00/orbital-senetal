import React from 'react';
import { useDash } from '../context/DashboardContext';
import { Plane, Activity, CloudLightning, Satellite, Anchor, Zap, RotateCcw, Star } from 'lucide-react';

const TOGGLE_DEF = [
  { key: 'flights',  label: 'LIVE FLIGHTS',   Icon: Plane,         colorOn: 'var(--accent-cyan)'  },
  { key: 'sats',     label: 'STATIONS/ISS',   Icon: Satellite,     colorOn: 'var(--accent-green)' },
  { key: 'starlink', label: 'STARLINK',        Icon: Star,          colorOn: '#00cc88'             },
  { key: 'military', label: 'MILITARY SATS',  Icon: RotateCcw,     colorOn: '#ff6600'             },
  { key: 'gpsjam',   label: 'GPS JAMMING',    Icon: Zap,           colorOn: 'var(--accent-red)'   },
  { key: 'maritime', label: 'MARITIME AIS',   Icon: Anchor,        colorOn: '#ff8c00'             },
  { key: 'seismic',  label: 'SEISMIC',        Icon: Activity,      colorOn: 'var(--accent-red)'   },
  { key: 'weather',  label: 'WEATHER RADAR',  Icon: CloudLightning,colorOn: 'var(--accent-cyan)'  },
];

function Toggle({ def, value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 10, color: value ? def.colorOn : 'var(--text-dim)', cursor: 'pointer', transition: 'color .2s' }}>
        <def.Icon size={12} />
        {def.label}
      </label>
      <label className="toggle">
        <input type="checkbox" checked={value} onChange={onChange} />
        <div className="toggle-track" />
        <div className="toggle-thumb" />
      </label>
    </div>
  );
}

export default function MainArea() {
  const { activeLayer, toggles, toggleLayer, dataStatus, liveFlights, liveStations, liveStarlink, liveMilitary, liveISS } = useDash();

  return (
    <main className="main-area">
      {/* Globe reticle */}
      <div className="reticle">
        <div className="reticle-lb" />
        <div className="reticle-rt" />
        <div className="reticle-cx" />
        <div className="reticle-label">CENTER_V_CAL</div>
      </div>

      <div className="left-panels">

        {/* Data Source Status HUD */}
        <div className="panel">
          <div className="panel-hdr">DATA SOURCES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {Object.entries(dataStatus).map(([key, s]) => {
              const isLive     = s.status === 'LIVE' || s.status === 'FALLBACK';
              const isFetching = s.status === 'FETCHING' || s.status === 'INIT';
              return (
                <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '3px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-dim)' }}>
                    <div className={`dot ${isLive ? 'green' : isFetching ? 'amber' : 'red'} ${isFetching ? 'animate-blink' : ''}`} />
                    {s.label}
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: isLive ? 'var(--accent-green)' : isFetching ? 'var(--accent-amber)' : 'var(--accent-red)' }}>
                    {isFetching ? 'SYNC…' : s.status === 'ERROR' ? 'ERR' : `${s.count}`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* System Status */}
        <div className="panel">
          <div className="panel-hdr">
            SYSTEM STATUS
            <div className="dot green animate-blink" style={{ marginLeft: 'auto' }} />
          </div>
          {[
            { lbl: 'NODE',    val: 'SENTINEL_09',                cls: 'cyan'  },
            { lbl: 'AIRCRAFT',val: `${liveFlights.length}`,     cls: 'cyan'  },
            { lbl: 'STATIONS',val: `${liveStations.length}`,    cls: 'green' },
            { lbl: 'STARLINK', val: `${liveStarlink.length}`,   cls: 'green' },
            { lbl: 'CLASSIFIED',val:`${liveMilitary.length}`,   cls: 'amber' },
            { lbl: 'ISS',     val: liveISS ? '1 TRACKING' : '–', cls: liveISS ? 'green' : '' },
          ].map(r => (
            <div key={r.lbl} className="stat-row">
              <span className="lbl">{r.lbl}</span>
              <span className={`val ${r.cls}`}>{r.val}</span>
            </div>
          ))}
        </div>

        {/* Tactical Toggles */}
        <div className="panel">
          <div className="panel-hdr">TACTICAL TOGGLES</div>
          {TOGGLE_DEF.map(def => (
            <Toggle key={def.key} def={def} value={toggles[def.key]} onChange={() => toggleLayer(def.key)} />
          ))}
        </div>

        {/* Contextual layer panel */}
        {activeLayer === 'FLIGHTS' && <LazyFlightPanel />}
        {activeLayer === 'SAT'     && <LazySatPanel />}
        {activeLayer === 'WEATHER' && <LazyWxPanel />}

      </div>
    </main>
  );
}

// Lazy-loaded contextual panels
import FlightPanel    from './panels/FlightPanel';
import SatellitePanel from './panels/SatellitePanel';
import WeatherPanel   from './panels/WeatherPanel';

function LazyFlightPanel()  { return <FlightPanel />;    }
function LazySatPanel()     { return <SatellitePanel />; }
function LazyWxPanel()      { return <WeatherPanel />;   }
