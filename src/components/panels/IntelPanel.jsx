import React, { useState } from 'react';
import { Radio, Terminal, Lock } from 'lucide-react';
import { INTEL_FEED } from '../../data/mockData';

const msgColor = { cyan: 'var(--accent-cyan)', red: 'var(--accent-red)', green: 'var(--accent-green)', amber: 'var(--accent-amber)', white: 'var(--text-main)' };

export default function IntelPanel() {
  const [filter, setFilter] = useState('ALL');

  const filtered = filter === 'ALL' ? INTEL_FEED : INTEL_FEED.filter(e => e.level === filter.toLowerCase());

  return (
    <div className="panel" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <Terminal size={13} style={{ color: 'var(--accent-cyan)' }} />
        LIVE TELEMETRY FEED
        <span className="animate-blink" style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent-green)' }}>● LIVE</span>
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
        {['ALL', 'RED', 'CYAN', 'GREEN', 'AMBER'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '2px 7px',
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: filter === f ? 'white' : 'var(--text-dim)',
              background: filter === f ? 'rgba(0,229,255,0.12)' : 'transparent',
              border: `1px solid ${filter === f ? 'rgba(0,229,255,0.4)' : 'rgba(255,255,255,0.07)'}`,
              borderRadius: 2,
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >{f}</button>
        ))}
      </div>

      {/* Feed */}
      <div className="intel-log">
        {filtered.map((e, i) => (
          <div key={i} className="intel-entry">
            <div className="intel-ts">[{e.ts}]</div>
            <div className="intel-msg" style={{ color: msgColor[e.level] || 'var(--text-main)' }}>{e.msg}</div>
          </div>
        ))}
      </div>

      <div style={{ height: 1, background: 'rgba(0,229,255,0.08)', margin: '10px 0' }} />

      <div style={{ display: 'flex', gap: 6 }}>
        <button className="btn btn-cyan" style={{ flex: 1, justifyContent: 'center' }}>
          <Radio size={11} /> INTERCEPT
        </button>
        <button className="btn btn-red" style={{ flex: 1, justifyContent: 'center' }}>
          <Lock size={11} /> ENCRYPT
        </button>
      </div>
    </div>
  );
}
