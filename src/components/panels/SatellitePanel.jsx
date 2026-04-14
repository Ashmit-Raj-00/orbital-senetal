import React, { useState } from 'react';
import { Satellite, CheckCircle } from 'lucide-react';
import { useDash } from '../../context/DashboardContext';

export default function SatellitePanel() {
  const { liveStations, liveStarlink, liveMilitary, liveISS, selectedSat, setSelectedSat, flyTo, dataStatus } = useDash();
  const [tab, setTab] = useState('STATIONS');

  const allSats = [...liveStations, ...liveStarlink.slice(0, 20), ...liveMilitary.slice(0, 10)];
  const src = dataStatus?.celestrak;

  const handleSelect = (s) => {
    setSelectedSat(s);
    flyTo(s.lat, s.lng, 0.5);
  };

  return (
    <div className="panel animate-fadein" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <Satellite size={13} style={{ color: 'var(--accent-green)' }} />
        ORBITAL SURVEILLANCE
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: src?.status === 'LIVE' ? 'var(--accent-green)' : 'var(--accent-amber)' }}>
          {src?.count || '—'} SATS
        </span>
      </div>

      <div className="tab-bar">
        {['STATIONS', 'STARLINK', 'MILITARY', 'ISS LIVE'].map(t => (
          <div key={t} className={`tab-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</div>
        ))}
      </div>

      {tab === 'STATIONS' && (
        <div style={{ maxHeight: 240, overflowY: 'auto' }}>
          {liveStations.length === 0 && <div style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: 10, padding: '12px 0', textAlign: 'center' }}>SYNCING CELESTRAK…</div>}
          {liveStations.map((s, i) => (
            <div key={i} className="sat-row" onClick={() => handleSelect(s)}>
              <div>
                <div className="sat-name">{s.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-dim)' }}>ALT: {s.alt?.toFixed(0)} km</div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent-green)' }}>{s.vel} km/s</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'STARLINK' && (
        <div>
          <div className="stat-row"><span className="lbl">TRACKED</span><span className="val green">{liveStarlink.length}</span></div>
          <div style={{ maxHeight: 200, overflowY: 'auto', marginTop: 8 }}>
            {liveStarlink.slice(0, 30).map((s, i) => (
              <div key={i} className="sat-row" onClick={() => handleSelect(s)}>
                <div className="sat-name" style={{ fontSize: 10, color: '#00cc88' }}>{s.name}</div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>{s.alt?.toFixed(0)} km</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'MILITARY' && (
        <div>
          <div className="stat-row"><span className="lbl">CLASSIFIED OBJECTS</span><span className="val amber">{liveMilitary.length}</span></div>
          <div style={{ maxHeight: 200, overflowY: 'auto', marginTop: 8 }}>
            {liveMilitary.slice(0, 20).map((s, i) => (
              <div key={i} className="sat-row" onClick={() => handleSelect(s)}>
                <div className="sat-name" style={{ fontSize: 10, color: '#ff6600' }}>{s.name}</div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>{s.alt?.toFixed(0)} km</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'ISS LIVE' && (
        <div className="animate-fadein">
          {liveISS ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <CheckCircle size={14} style={{ color: 'var(--accent-green)' }} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: '#ffdd00' }}>ISS (ZARYA)</div>
                <span className="tag green" style={{ marginLeft: 'auto' }}>LIVE</span>
              </div>
              {[
                { lbl: 'LATITUDE',   val: `${liveISS.lat?.toFixed(4)}°` },
                { lbl: 'LONGITUDE',  val: `${liveISS.lng?.toFixed(4)}°` },
                { lbl: 'ALTITUDE',   val: `${liveISS.alt?.toFixed(1)} km` },
                { lbl: 'VELOCITY',   val: `${liveISS.vel} km/s` },
                { lbl: 'VISIBILITY', val: liveISS.visibility || '—' },
              ].map(m => (
                <div key={m.lbl} className="stat-row">
                  <span className="lbl">{m.lbl}</span>
                  <span className="val">{m.val}</span>
                </div>
              ))}
              <button className="btn btn-cyan" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }} onClick={() => flyTo(liveISS.lat, liveISS.lng, 0.5)}>
                FLY TO ISS
              </button>
            </>
          ) : (
            <div style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: 10, textAlign: 'center', padding: '20px 0' }}>ACQUIRING ISS SIGNAL…</div>
          )}
        </div>
      )}
    </div>
  );
}
