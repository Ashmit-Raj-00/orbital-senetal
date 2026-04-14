import React, { useState } from 'react';
import { CloudLightning, Droplets, Wind, Eye, Thermometer, Sun } from 'lucide-react';
import { WEATHER_REGIONS } from '../../data/mockData';

const conditionColor = { CLEAR: 'var(--accent-cyan)', OVERCAST: 'var(--text-mid)', TROPICAL: 'var(--accent-amber)', DESERT: 'var(--accent-red)' };

export default function WeatherPanel() {
  const [region, setRegion] = useState(0);
  const wx = WEATHER_REGIONS[region];

  return (
    <div className="panel animate-fadein" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <CloudLightning size={13} style={{ color: 'var(--accent-cyan)' }} />
        METEOROLOGICAL DATA
      </div>

      {/* Region selector */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
        {WEATHER_REGIONS.map((r, i) => (
          <button
            key={r.name}
            className={`btn ${region === i ? 'btn-cyan' : ''}`}
            style={{ padding: '2px 8px', fontSize: 9, border: region === i ? '' : '1px solid rgba(255,255,255,0.1)', color: region === i ? 'var(--accent-cyan)' : 'var(--text-dim)' }}
            onClick={() => setRegion(i)}
          >
            {r.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Big metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12, textAlign: 'center' }}>
        <div className="wx-metric">
          <Thermometer size={14} style={{ color: 'var(--accent-red)', display: 'block', margin: '0 auto 4px' }} />
          <div className="wx-val">{wx.temp}</div>
          <div className="wx-lbl">TEMP</div>
        </div>
        <div className="wx-metric">
          <Wind size={14} style={{ color: 'var(--accent-cyan)', display: 'block', margin: '0 auto 4px' }} />
          <div className="wx-val">{wx.wind}</div>
          <div className="wx-lbl">JET STREAM</div>
        </div>
        <div className="wx-metric">
          <Droplets size={14} style={{ color: '#60a5fa', display: 'block', margin: '0 auto 4px' }} />
          <div className="wx-val">{wx.humidity}</div>
          <div className="wx-lbl">HUMIDITY</div>
        </div>
      </div>

      {/* Condition */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid rgba(0,229,255,0.08)' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)', letterSpacing: '0.08em' }}>CONDITION</div>
        <div className="tag" style={{ color: conditionColor[wx.condition], border: `1px solid ${conditionColor[wx.condition]}40`, background: `${conditionColor[wx.condition]}10` }}>{wx.condition}</div>
      </div>

      {/* Advisory */}
      <div style={{ marginTop: 10, padding: 8, background: 'rgba(255,51,68,0.06)', borderLeft: '2px solid var(--accent-red)', borderRadius: '0 2px 2px 0' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent-red)', letterSpacing: '0.08em', marginBottom: 4 }}>SEVERE ADVISORY</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.72)', lineHeight: 1.4 }}>
          Category 4 Cyclone forming in Pacific Sector 9. Anticipated landfall in 72 hrs. Redirecting orbital scanners.
        </div>
      </div>

      {/* Extra metrics */}
      <div style={{ marginTop: 10 }}>
        {[
          { lbl: 'PRESSURE', val: '1013 hPa', icon: Sun },
          { lbl: 'VISIBILITY', val: '12 NM', icon: Eye },
          { lbl: 'SST', val: '+24°C', icon: Thermometer },
        ].map(m => (
          <div key={m.lbl} className="stat-row">
            <span className="lbl" style={{ display: 'flex', alignItems: 'center', gap: 5 }}><m.icon size={10} />{m.lbl}</span>
            <span className="val">{m.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
