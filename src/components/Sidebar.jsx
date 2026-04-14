import React from 'react';
import { Globe2, CloudLightning, Plane, Satellite, Activity, Monitor, HelpCircle, Crosshair, Layers } from 'lucide-react';
import { useDash, LAYERS } from '../context/DashboardContext';

const NAV = [
  { id: 'EARTH',   icon: Globe2,        label: 'EARTH'   },
  { id: 'WEATHER', icon: CloudLightning, label: 'WTHR'   },
  { id: 'FLIGHTS', icon: Plane,          label: 'FLTS'   },
  { id: 'SAT',     icon: Satellite,      label: 'SAT'    },
];

export default function Sidebar() {
  const { activeLayer, setActiveLayer, toggles, toggleLayer } = useDash();

  return (
    <aside className="sidebar">
      {/* User */}
      <div className="user-avatar">
        <Crosshair size={20} style={{ color: 'var(--accent-cyan)' }} />
      </div>
      <div className="user-id">ALPHA-1</div>

      {/* Primary nav */}
      {NAV.map(item => (
        <div
          key={item.id}
          className={`sideitem ${activeLayer === item.id ? 'active' : ''}`}
          onClick={() => setActiveLayer(item.id)}
          title={item.id}
        >
          <item.icon />
          <span className="sideitem-lbl">{item.label}</span>
        </div>
      ))}

      <div className="side-divider" />

      {/* Quick layer toggles */}
      <div className="sideitem" title="Toggle Flights" onClick={() => toggleLayer('flights')} style={{ color: toggles.flights ? 'var(--accent-cyan)' : 'var(--text-dim)' }}>
        <Plane />
        <span className="sideitem-lbl">FLT</span>
      </div>
      <div className="sideitem" title="Toggle Satellites" onClick={() => toggleLayer('sats')} style={{ color: toggles.sats ? 'var(--accent-green)' : 'var(--text-dim)' }}>
        <Layers />
        <span className="sideitem-lbl">SAT</span>
      </div>
      <div className="sideitem" title="Toggle Seismic" onClick={() => toggleLayer('seismic')} style={{ color: toggles.seismic ? 'var(--accent-red)' : 'var(--text-dim)' }}>
        <Activity />
        <span className="sideitem-lbl">SES</span>
      </div>

      <div className="side-spacer" />
      <div className="side-divider" />

      <div className="sideitem" title="Diagnostics">
        <Monitor />
        <span className="sideitem-lbl">DIAG</span>
      </div>
      <div className="sideitem" title="Help">
        <HelpCircle />
        <span className="sideitem-lbl">HELP</span>
      </div>
    </aside>
  );
}
