import React, { useState } from 'react';
import { Satellite, ZapOff, CheckCircle, AlertTriangle } from 'lucide-react';
import { useDash } from '../../context/DashboardContext';
import { SATELLITES, CONSTELLATIONS } from '../../data/mockData';

function statusIcon(s) {
  if (s === 'OPERATIONAL') return <CheckCircle size={11} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />;
  if (s === 'CREWED')      return <CheckCircle size={11} style={{ color: 'var(--accent-cyan)',  flexShrink: 0 }} />;
  return <AlertTriangle size={11} style={{ color: 'var(--accent-amber)', flexShrink: 0 }} />;
}

export default function SatellitePanel() {
  const { selectedSat, setSelectedSat, flyTo, toggles, toggleLayer } = useDash();
  const [tab, setTab] = useState('CONSTELLATION');

  const sel = selectedSat || SATELLITES[0];

  return (
    <div className="panel animate-fadein" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <Satellite size={13} style={{ color: 'var(--accent-green)' }} />
        ORBITAL SURVEILLANCE
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>UPLINK</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent-green)' }}>93.2%</span>
        </div>
      </div>

      <div className="tab-bar">
        {['CONSTELLATION', 'TELEMETRY', 'TRACKS'].map(t => (
          <div key={t} className={`tab-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</div>
        ))}
      </div>

      {tab === 'CONSTELLATION' && (
        <div className="animate-fadein">
          <div className="stat-row"><span className="lbl">TOTAL TRACKED</span><span className="val cyan">2,481</span></div>
          <div className="stat-row"><span className="lbl">UPLINK STABILITY</span><span className="val green">93.2%</span></div>
          <div style={{ height: 1, background: 'rgba(0,229,255,0.08)', margin: '10px 0' }} />
          {CONSTELLATIONS.map(c => (
            <div key={c.name} className="sat-row" onClick={() => toggleLayer('sats')}>
              <div className="sat-name" style={{ color: c.color }}>{c.name}</div>
              <div className="sat-count" style={{ color: c.color === '#00ff66' ? 'var(--accent-green)' : 'var(--text-mid)' }}>{c.count.toLocaleString()} ACTIVE</div>
            </div>
          ))}
        </div>
      )}

      {tab === 'TELEMETRY' && (
        <div className="animate-fadein">
          {/* Sat selector */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
            {SATELLITES.map(s => (
              <button key={s.id}
                className={`btn ${selectedSat?.id === s.id ? 'btn-green' : 'btn-cyan'}`}
                style={{ padding: '3px 8px', fontSize: 9 }}
                onClick={() => { setSelectedSat(s); flyTo(s.lat, s.lng, 1.2); }}
              >
                {s.id}
              </button>
            ))}
          </div>

          {/* Selected sat detail */}
          <div style={{ background: 'rgba(0,255,102,0.04)', border: '1px solid rgba(0,255,102,0.15)', padding: 10, marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Satellite size={16} style={{ color: 'var(--accent-green)' }} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--accent-green)' }}>{sel.id}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>ORBIT: {sel.orbit} | INC: {sel.inc}</div>
              </div>
              {statusIcon(sel.status)}
            </div>
            {[
              { lbl: 'ALTITUDE', val: `${sel.alt} KM` },
              { lbl: 'VELOCITY', val: `${sel.vel} KM/S` },
              { lbl: 'UPLINK', val: `${sel.uplink}%`, green: true },
              { lbl: 'STATUS', val: sel.status, green: true },
            ].map(m => (
              <div key={m.lbl} className="stat-row">
                <span className="lbl">{m.lbl}</span>
                <span className={`val ${m.green ? 'green' : ''}`}>{m.val}</span>
              </div>
            ))}
          </div>

          <button className="btn btn-cyan" style={{ width: '100%', justifyContent: 'center' }} onClick={() => flyTo(sel.lat, sel.lng, 0.9)}>
            INITIATE INTERCEPT DATA
          </button>
        </div>
      )}

      {tab === 'TRACKS' && (
        <div className="animate-fadein">
          {[
            { region: 'NORTH AMERICA', pct: 42 },
            { region: 'EURASIA', pct: 89 },
            { region: 'MIDDLE EAST', pct: 71 },
            { region: 'PACIFIC', pct: 55 },
          ].map(r => (
            <div key={r.region} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, marginBottom: 4 }}>
                <span style={{ color: 'var(--text-dim)' }}>{r.region}</span>
                <span style={{ color: 'var(--accent-green)' }}>{r.pct}% COVERAGE</span>
              </div>
              <div className="bar-wrap"><div className="bar-fill green" style={{ width: `${r.pct}%` }} /></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
