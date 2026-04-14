import React, { useState } from 'react';
import { Plane, ChevronRight, Lock, RefreshCw } from 'lucide-react';
import { useDash } from '../../context/DashboardContext';

export default function FlightPanel() {
  const { liveFlights, selectedFlight, setSelectedFlight, flyTo, dataStatus } = useDash();
  const [tab, setTab] = useState('LIST');
  const [search, setSearch] = useState('');

  const src = dataStatus?.opensky;
  const flights = search
    ? liveFlights.filter(f => f.callsign.toUpperCase().includes(search.toUpperCase()) || f.country?.toLowerCase().includes(search.toLowerCase()))
    : liveFlights;

  const sel = selectedFlight || liveFlights[0];

  return (
    <div className="panel animate-fadein" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <Plane size={13} style={{ color: 'var(--accent-cyan)' }} />
        LIVE FLIGHT TRACKING
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: src?.status === 'LIVE' ? 'var(--accent-green)' : 'var(--accent-amber)' }}>
          {src?.count || '—'} AC
        </span>
      </div>

      <div className="tab-bar">
        {['LIST', 'DETAIL', 'SECTOR'].map(t => (
          <div key={t} className={`tab-item ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</div>
        ))}
      </div>

      {tab === 'LIST' && (
        <>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="SEARCH CALLSIGN / COUNTRY..."
            style={{ width: '100%', padding: '5px 8px', marginBottom: 8, background: 'rgba(0,229,255,0.04)', border: '1px solid rgba(0,229,255,0.12)', color: 'var(--text-main)', fontSize: 10, fontFamily: 'var(--font-mono)', outline: 'none', borderRadius: 2 }}
          />
          <div style={{ maxHeight: 220, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0 }}>
            {flights.slice(0, 40).map(f => (
              <div
                key={f.icao24}
                className={`flight-card ${selectedFlight?.icao24 === f.icao24 ? 'selected' : ''}`}
                onClick={() => { setSelectedFlight(f); flyTo(f.lat, f.lng, 0.6); setTab('DETAIL'); }}
                style={{ marginBottom: 4 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="flight-id" style={{ fontSize: 13 }}>{f.callsign}</div>
                  <div className="tag cyan">{f.country?.slice(0,8)}</div>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 3, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>
                  <span>{f.altitude.toLocaleString()} FT</span>
                  <span>{f.velocity} KTS</span>
                  <span>HDG {f.heading}°</span>
                </div>
              </div>
            ))}
            {flights.length === 0 && (
              <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                <RefreshCw size={16} style={{ display: 'block', margin: '0 auto 8px', animation: 'spin 1s linear infinite' }} />
                SYNCING OPENSKY FEED…
              </div>
            )}
          </div>
        </>
      )}

      {tab === 'DETAIL' && sel && (
        <div className="animate-fadein">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--accent-cyan)', marginBottom: 10 }}>{sel.callsign}</div>
          <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginBottom: 12 }}>ICAO24: {sel.icao24} · {sel.country}</div>
          {[
            { lbl: 'ALTITUDE',    val: `${sel.altitude?.toLocaleString()} FT` },
            { lbl: 'GROUND SPD',  val: `${sel.velocity} KTS` },
            { lbl: 'HEADING',     val: `${sel.heading}°` },
            { lbl: 'VERT RATE',   val: `${sel.vertRate > 0 ? '+' : ''}${sel.vertRate} FPM` },
            { lbl: 'SQUAWK',      val: sel.squawk, cyan: true },
            { lbl: 'POSITION',    val: `${sel.lat?.toFixed(3)}°, ${sel.lng?.toFixed(3)}°` },
          ].map(m => (
            <div key={m.lbl} className="stat-row">
              <span className="lbl">{m.lbl}</span>
              <span className={`val ${m.cyan ? 'cyan' : ''}`}>{m.val}</span>
            </div>
          ))}
          <div style={{ height: 1, background: 'rgba(0,229,255,0.08)', margin: '10px 0' }} />
          <button className="btn btn-solid-green" style={{ width: '100%', justifyContent: 'center' }} onClick={() => flyTo(sel.lat, sel.lng, 0.4)}>
            <Lock size={11} /> LOCK TRACKING
          </button>
        </div>
      )}

      {tab === 'SECTOR' && (
        <div className="animate-fadein">
          {[
            { lbl: 'TOTAL AIRCRAFT', val: liveFlights.length, cls: 'cyan' },
            { lbl: 'AIRBORNE',       val: liveFlights.filter(f => f.altitude > 1000).length, cls: 'cyan' },
            { lbl: 'OPENSKY STATUS', val: src?.status || '—', cls: src?.status === 'LIVE' ? 'green' : 'amber' },
            { lbl: 'LAST SYNC',      val: 'LIVE ∙ 15s',       cls: 'green' },
          ].map(r => (
            <div key={r.lbl} className="stat-row">
              <span className="lbl">{r.lbl}</span>
              <span className={`val ${r.cls}`}>{r.val}</span>
            </div>
          ))}
          <div style={{ height: 1, background: 'rgba(0,229,255,0.08)', margin: '10px 0' }} />
          <div style={{ fontSize: 9, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>TOP COUNTRIES</div>
          {(() => {
            const counts = liveFlights.reduce((acc, f) => { acc[f.country] = (acc[f.country] || 0) + 1; return acc; }, {});
            const maxCount = Math.max(...Object.values(counts), 1);
            return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([c, n]) => (
              <div key={c} style={{ marginBottom: 6 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10, marginBottom: 3 }}>
                  <span style={{ color: 'var(--text-dim)' }}>{c}</span>
                  <span style={{ color: 'var(--accent-cyan)' }}>{n}</span>
                </div>
                <div className="bar-wrap"><div className="bar-fill cyan" style={{ width: `${Math.min(100, (n / maxCount) * 100)}%` }} /></div>
              </div>
            ));
          })()}
        </div>
      )}
    </div>
  );
}
