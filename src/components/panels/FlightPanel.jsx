import React, { useState } from 'react';
import { Plane, ChevronRight, Lock } from 'lucide-react';
import { useDash } from '../../context/DashboardContext';
import { FLIGHTS } from '../../data/mockData';

export default function FlightPanel() {
  const { selectedFlight, setSelectedFlight, flyTo } = useDash();
  const [tab, setTab] = useState('LIST');

  const sel = selectedFlight || FLIGHTS[0];

  const handleSelect = (f) => {
    setSelectedFlight(f);
    flyTo(f.lat, f.lng, 1.1);
    setTab('DETAIL');
  };

  return (
    <div className="panel animate-fadein" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <Plane size={13} style={{ color: 'var(--accent-cyan)' }} />
        FLIGHT TRACKING
        <div className="hdr-badge cyan" style={{ color: 'var(--accent-cyan)', border: '1px solid var(--accent-cyan)', padding: '1px 6px', fontSize: 9, fontFamily: 'var(--font-mono)', marginLeft: 'auto' }}>
          {FLIGHTS.length} ACTIVE
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-bar" style={{ marginBottom: 10 }}>
        {['LIST', 'DETAIL', 'SECTOR'].map(t => (
          <div key={t} className={`tab-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</div>
        ))}
      </div>

      {tab === 'LIST' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {FLIGHTS.map(f => (
            <div key={f.id} className={`flight-card ${selectedFlight?.id === f.id ? 'selected' : ''}`} onClick={() => handleSelect(f)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div className="flight-id">{f.id}</div>
                <div className="tag green">{f.status}</div>
              </div>
              <div className="flight-route">
                <span className="iata" style={{ fontSize: 14 }}>{f.from}</span>
                <ChevronRight size={12} style={{ color: 'var(--text-dim)' }} />
                <span className="iata" style={{ fontSize: 14 }}>{f.to}</span>
                <span style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginLeft: 'auto' }}>{f.alt.toLocaleString()} FT</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'DETAIL' && (
        <div className="animate-fadein">
          {/* Route */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, color: 'white' }}>{sel.from}</div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{sel.fromCity}</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <Plane size={16} style={{ color: 'var(--accent-cyan)' }} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)', marginTop: 2 }}>EN-ROUTE</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, color: 'white' }}>{sel.to}</div>
              <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{sel.toCity}</div>
            </div>
          </div>

          {/* Metrics grid */}
          <div className="flight-meta" style={{ marginBottom: 12 }}>
            {[
              { lbl: 'ALTITUDE', val: `${sel.alt.toLocaleString()} FT` },
              { lbl: 'GROUND SPD', val: `${sel.spd} KTS` },
              { lbl: 'SQUAWK', val: sel.squawk, cyan: true },
              { lbl: 'VERT RATE', val: `${sel.vr} FPM` },
              { lbl: 'HEADING', val: `${sel.heading}°` },
              { lbl: 'TYPE', val: sel.type.split(' ')[0] },
            ].map(m => (
              <div key={m.lbl} className="flight-meta-item">
                <div className="lbl">{m.lbl}</div>
                <div className={`val ${m.cyan ? 'cyan' : ''}`} style={{ color: m.cyan ? 'var(--accent-cyan)' : 'white', fontFamily: 'var(--font-mono)', fontSize: 13 }}>{m.val}</div>
              </div>
            ))}
          </div>

          {/* Vessel */}
          <div style={{ background: 'rgba(0,229,255,0.04)', border: '1px solid rgba(0,229,255,0.12)', padding: 10, marginBottom: 10 }}>
            <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginBottom: 4, letterSpacing: '0.1em' }}>VESSEL IDENT</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'white' }}>{sel.type}</div>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>REG: {sel.reg}</div>
          </div>

          <button className="btn btn-solid-green" style={{ width: '100%', justifyContent: 'center' }} onClick={() => flyTo(sel.lat, sel.lng, 0.8)}>
            <Lock size={12} /> INITIATE TRACKING LOCK
          </button>
        </div>
      )}

      {tab === 'SECTOR' && (
        <div className="animate-fadein">
          <div className="stat-row"><span className="lbl">ACTIVE CRAFT</span><span className="val cyan">{FLIGHTS.length}</span></div>
          <div className="stat-row"><span className="lbl">CONFLICT ALERTS</span><span className="val red">03</span></div>
          <div className="stat-row"><span className="lbl">SYS INTEGRITY</span><span className="val green">99.4%</span></div>
          <div className="stat-row"><span className="lbl">SAT SYNC</span><span className="val green">SYNC_OK</span></div>
          <div style={{ height: 1, background: 'rgba(0,229,255,0.08)', margin: '10px 0' }} />
          <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginBottom: 8, letterSpacing: '0.08em' }}>SECTOR INTEGRITY</div>
          <div className="bar-wrap"><div className="bar-fill green" style={{ width: '99%' }} /></div>
        </div>
      )}
    </div>
  );
}
