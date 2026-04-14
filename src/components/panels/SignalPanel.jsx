import React from 'react';
import { SIGNAL_BARS } from '../../data/mockData';

const colorOf = (v) => v < 35 ? 'var(--accent-red)' : v < 60 ? 'var(--accent-amber)' : 'var(--accent-green)';

export default function SignalPanel() {
  return (
    <div className="panel" style={{ width: '100%' }}>
      <div className="panel-hdr">
        SIGNAL INTEGRITY
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent-green)' }}>99.2% STABLE</span>
      </div>

      {/* Bar graph */}
      <div className="sigbars" style={{ marginBottom: 6 }}>
        {SIGNAL_BARS.map((v, i) => (
          <div
            key={i}
            className="sigbar"
            style={{
              height: `${v}%`,
              background: colorOf(v),
              boxShadow: v < 35 ? 'var(--glow-red)' : v < 60 ? 'var(--glow-amber)' : undefined,
              opacity: 0.85,
            }}
          />
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>
        <span>UPLINK 12.4 GHZ</span>
        <span>DOWNLINK 14.8 GHZ</span>
      </div>

      <div style={{ height: 1, background: 'rgba(0,229,255,0.08)', margin: '10px 0' }} />

      {[
        { lbl: 'LATENCY',    val: '42 ms',    ok: true  },
        { lbl: 'PACKET LOSS',val: '0.02%',    ok: true  },
        { lbl: 'JITTER',     val: '3.1 ms',   ok: true  },
        { lbl: 'BAND WIDTH', val: '10.2 Gbps',ok: true  },
      ].map(m => (
        <div key={m.lbl} className="stat-row">
          <span className="lbl">{m.lbl}</span>
          <span className={`val ${m.ok ? 'green' : 'red'}`}>{m.val}</span>
        </div>
      ))}
    </div>
  );
}
