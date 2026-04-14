import React from 'react';
import { Plane, Activity, CloudLightning, Satellite } from 'lucide-react';
import { useDash } from '../context/DashboardContext';
import FlightPanel    from './panels/FlightPanel';
import SatellitePanel from './panels/SatellitePanel';
import WeatherPanel   from './panels/WeatherPanel';

const TOGGLE_DEF = [
  { key: 'flights', label: 'LIVE FLIGHTS',   Icon: Plane,         colorOn: 'var(--accent-cyan)' },
  { key: 'seismic', label: 'SEISMIC',        Icon: Activity,      colorOn: 'var(--accent-red)'  },
  { key: 'weather', label: 'WEATHER RADAR',  Icon: CloudLightning,colorOn: 'var(--accent-cyan)' },
  { key: 'sats',    label: 'ACTIVE SATS',    Icon: Satellite,     colorOn: 'var(--accent-green)'},
];

function TacticalToggle({ def, value, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 11, color: value ? def.colorOn : 'var(--text-dim)', cursor: 'pointer', transition: 'color .2s' }}>
        <def.Icon size={13} />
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
  const { activeLayer, toggles, toggleLayer } = useDash();

  return (
    <main className="main-area">
      {/* Globe reticle */}
      <div className="reticle">
        <div className="reticle-lb" />
        <div className="reticle-rt" />
        <div className="reticle-cx" />
        <div className="reticle-label">CENTER_V_CAL</div>
      </div>

      {/* Left floating panels */}
      <div className="left-panels">

        {/* System Status */}
        <div className="panel">
          <div className="panel-hdr">
            SYSTEM STATUS
            <div className="dot green animate-blink" style={{ marginLeft: 'auto' }} />
          </div>
          {[
            { lbl: 'NODE',    val: 'SENTINEL_09', cls: 'cyan'  },
            { lbl: 'SECTOR',  val: 'S-76-ALPHA',  cls: ''      },
            { lbl: 'OVERLAY', val: activeLayer,   cls: 'cyan'  },
            { lbl: 'LINK',    val: 'SECURE',       cls: 'green' },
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
            <TacticalToggle
              key={def.key}
              def={def}
              value={toggles[def.key]}
              onChange={() => toggleLayer(def.key)}
            />
          ))}
        </div>

        {/* Layer sub-panel */}
        {activeLayer === 'FLIGHTS' && <FlightPanel />}
        {activeLayer === 'SAT'     && <SatellitePanel />}
        {activeLayer === 'WEATHER' && <WeatherPanel />}

      </div>
    </main>
  );
}
