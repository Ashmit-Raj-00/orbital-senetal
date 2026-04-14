import React from 'react';
import { AlertTriangle, Crosshair, ZapOff } from 'lucide-react';
import { useDash } from '../../context/DashboardContext';
import { ALERTS } from '../../data/mockData';

export default function AlertsPanel() {
  const { flyTo, toggleLayer } = useDash();

  const handleClick = (a) => {
    if (a.lat || a.lng) flyTo(a.lat, a.lng, 1.0);
    if (a.id === 'A001') toggleLayer('seismic');
  };

  return (
    <div className="panel panel-red" style={{ width: '100%' }}>
      <div className="panel-hdr" style={{ color: 'var(--accent-red)' }}>
        <AlertTriangle size={13} />
        ACTIVE ALERTS
        <span className="animate-blink" style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent-red)' }}>
          ● LIVE
        </span>
      </div>
      {ALERTS.map(a => (
        <div key={a.id} className={`alert-card ${a.level}`} onClick={() => handleClick(a)}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className={`alert-card-title text-${a.level}`}>{a.title}</div>
            {(a.lat || a.lng) && <Crosshair size={10} style={{ color: 'var(--text-dim)' }} />}
          </div>
          <div className="alert-card-desc">{a.msg}</div>
          <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', marginTop: 4 }}>
            {a.ts} UTC · CLICK TO CENTER
          </div>
        </div>
      ))}
    </div>
  );
}
