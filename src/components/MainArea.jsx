import React from 'react';
import { Plane, Activity, CloudLightning, Satellite, Anchor, Zap, RotateCcw, Star } from 'lucide-react';
import { useDash } from '../context/DashboardContext';
import FlightPanel    from './panels/FlightPanel';
import SatellitePanel from './panels/SatellitePanel';
import WeatherPanel   from './panels/WeatherPanel';

const TOGGLE_DEF = [
  { key: 'flights',  label: 'LIVE FLIGHTS',   Icon: Plane,          colorOn: 'var(--accent-cyan)'  },
  { key: 'sats',     label: 'STATIONS/ISS',   Icon: Satellite,      colorOn: 'var(--accent-green)' },
  { key: 'starlink', label: 'STARLINK',        Icon: Star,           colorOn: '#00cc88'             },
  { key: 'military', label: 'MILITARY SATS',  Icon: RotateCcw,      colorOn: '#ff6600'             },
  { key: 'gpsjam',   label: 'GPS JAMMING',    Icon: Zap,            colorOn: 'var(--accent-red)'   },
  { key: 'maritime', label: 'MARITIME AIS',   Icon: Anchor,         colorOn: '#ff8c00'             },
  { key: 'seismic',  label: 'SEISMIC',        Icon: Activity,       colorOn: 'var(--accent-red)'   },
  { key: 'weather',  label: 'WEATHER RADAR',  Icon: CloudLightning, colorOn: 'var(--accent-cyan)'  },
];

function ToggleRow({ def, value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 10, color: value ? def.colorOn : 'var(--text-dim)', transition: 'color .2s', userSelect: 'none' }}>
        <def.Icon size={12} />
        {def.label}
      </span>
      <div
        role="switch"
        aria-checked={value}
        tabIndex={0}
        onClick={onChange}
        onKeyDown={e => e.key === 'Enter' || e.key === ' ' ? onChange() : null}
        style={{
          position: 'relative', width: 34, height: 16,
          background: value ? 'rgba(0,255,102,0.15)' : 'rgba(255,255,255,0.08)',
          border: `1px solid ${value ? 'var(--accent-green)' : 'rgba(255,255,255,0.12)'}`,
          borderRadius: 10, cursor: 'pointer', flexShrink: 0, transition: 'all 0.2s',
        }}
      >
        <div style={{
          position: 'absolute',
          top: 2, left: value ? 20 : 2,
          width: 10, height: 10, borderRadius: '50%',
          background: value ? 'var(--accent-green)' : 'var(--text-dim)',
          boxShadow: value ? 'var(--glow-green)' : 'none',
          transition: 'all 0.2s',
        }} />
      </div>
    </div>
  );
}

export default function MainArea() {
  const {
    activeLayer, toggles, toggleLayer,
    dataStatus, liveFlights, liveStations, liveStarlink, liveMilitary, liveISS,
  } = useDash();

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

        {/* System Status */}
        <div className="panel">
          <div className="panel-hdr">
            SYSTEM STATUS
            <div className="dot green animate-blink" style={{ marginLeft: 'auto' }} />
          </div>
          {[
            { lbl: 'NODE',      val: 'SENTINEL_09',              cls: 'cyan'  },
            { lbl: 'AIRCRAFT',  val: `${liveFlights.length}`,    cls: 'cyan'  },
            { lbl: 'STATIONS',  val: `${liveStations.length}`,   cls: 'green' },
            { lbl: 'STARLINK',  val: `${liveStarlink.length}`,   cls: 'green' },
            { lbl: 'CLASSIFIED',val: `${liveMilitary.length}`,   cls: 'amber' },
            { lbl: 'ISS',       val: liveISS ? '1 TRACKING' : '–', cls: liveISS ? 'green' : '' },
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
            <ToggleRow key={def.key} def={def} value={toggles[def.key]} onChange={() => toggleLayer(def.key)} />
          ))}
        </div>

        {/* Contextual layer panel */}
        {activeLayer === 'FLIGHTS' && <FlightPanel />}
        {activeLayer === 'SAT'     && <SatellitePanel />}
        {activeLayer === 'WEATHER' && <WeatherPanel />}

      </div>
    </main>
  );
}
