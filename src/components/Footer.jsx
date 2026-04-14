import React, { useState, useEffect } from 'react';
import { Play, History, Radio } from 'lucide-react';

const MODES = [
  { id: 'PLAYBACK',   Icon: Play    },
  { id: 'HISTORICAL', Icon: History },
  { id: 'LIVE',       Icon: Radio   },
];

export default function Footer() {
  const [mode, setMode] = useState('LIVE');
  const [time, setTime] = useState(new Date().toISOString());
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const iv = setInterval(() => {
      setTime(new Date().toISOString());
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <footer className="bottom-bar">
      {/* Mode buttons */}
      <div className="timeline-modes">
        {MODES.map(m => (
          <button key={m.id} className={`tmode-btn ${mode === m.id ? 'active' : ''}`} onClick={() => { setMode(m.id); setProgress(m.id === 'LIVE' ? 100 : 70); }}>
            <m.icon size={13} />
            {m.id}
          </button>
        ))}
      </div>

      {/* Timeline ruler */}
      <div className="timeline-ruler">
        <div className="ruler-ticks">
          {[...Array(16)].map((_, i) => <div key={i} className="ruler-tick" />)}
        </div>
        <div className="ruler-track">
          <div className="ruler-fill" style={{ width: `${progress}%` }}>
            <div className="ruler-head" />
          </div>
        </div>
      </div>

      {/* Timestamp */}
      <div className="ts-display">
        <span className="ts-label">SYS_CLK</span>
        <span className="ts-date">{time.split('T')[0]}</span>
        <span className="ts-time">
          {mode === 'LIVE'
            ? time.split('T')[1].slice(0, 12) + ' UTC'
            : '14:23:05.882 UTC'}
        </span>
      </div>
    </footer>
  );
}
