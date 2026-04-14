import React, { useState } from 'react';
import { Eye, Sliders, Camera } from 'lucide-react';

const MODES = ['NORMAL', 'NVG', 'FLIR', 'NOIR', 'SNOW'];
const LOCS  = ['TOKYO', 'LONDON', 'NEW YORK', 'DUBAI', 'SYDNEY', 'PARIS'];

export default function SurveillancePanel() {
  const [mode, setMode]   = useState('NORMAL');
  const [loc,  setLoc]    = useState('TOKYO');
  const [bloom, setBloom] = useState(60);
  const [sharp, setSharp] = useState(40);

  const modeColor = { NORMAL: '#fff', NVG: '#00ff66', FLIR: '#ff6600', NOIR: '#aaa', SNOW: '#99d6ff' };

  return (
    <div className="panel" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <Eye size={13} style={{ color: 'var(--accent-cyan)' }} />
        SURVEILLANCE VIEW
        <span className="animate-blink" style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--accent-red)' }}>● REC</span>
      </div>

      {/* Viewport */}
      <div style={{
        width: '100%', height: 140,
        background: mode === 'FLIR'   ? 'radial-gradient(ellipse, #1a0800 0%, #0a0400 100%)' :
                    mode === 'NVG'    ? 'radial-gradient(ellipse, #001a00 0%, #000800 100%)' :
                    mode === 'NOIR'   ? '#0a0a0a' :
                    mode === 'SNOW'   ? 'radial-gradient(ellipse, #e8f4ff 0%, #c8e0f0 100%)' :
                                       'radial-gradient(ellipse, #0a1020 0%, #030810 100%)',
        position: 'relative', overflow: 'hidden', marginBottom: 10, borderRadius: 2,
        border: '1px solid rgba(0,229,255,0.12)'
      }}>
        <div className="scanline-overlay" />
        {/* Crosshair */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 30, height: 30, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: 0, left: '50%', width: 1, height: '100%', background: modeColor[mode], opacity: 0.4 }} />
          <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: 1, background: modeColor[mode], opacity: 0.4 }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 8, height: 8, borderRadius: '50%', border: `1px solid ${modeColor[mode]}`, opacity: 0.8 }} />
        </div>
        {/* Corner HUD */}
        <div style={{ position: 'absolute', top: 6, left: 8, fontFamily: 'var(--font-mono)', fontSize: 8, color: modeColor[mode], opacity: 0.7, lineHeight: 1.6 }}>
          <div>ORB: 47439</div>
          <div>PASS: DESC-179</div>
          <div style={{ marginTop: 3 }}>TARGET: {loc}</div>
        </div>
        <div style={{ position: 'absolute', top: 6, right: 8, fontFamily: 'var(--font-mono)', fontSize: 8, color: modeColor[mode], opacity: 0.7, lineHeight: 1.6, textAlign: 'right' }}>
          <div>MODE: {mode}</div>
          <div>ALT: 2388M</div>
          <div>SUN: -50.6° EL</div>
        </div>
        <div style={{ position: 'absolute', bottom: 6, left: 8, fontFamily: 'var(--font-mono)', fontSize: 8, color: modeColor[mode], opacity: 0.55 }}>
          KH11-4166 OPS-4117 // {mode}
        </div>
      </div>

      {/* Mode selector */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 10, flexWrap: 'wrap' }}>
        {MODES.map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              padding: '3px 8px', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.04em',
              background: mode === m ? `${modeColor[m]}18` : 'transparent',
              border: `1px solid ${mode === m ? modeColor[m] : 'rgba(255,255,255,0.1)'}`,
              color: mode === m ? modeColor[m] : 'var(--text-dim)',
              borderRadius: 2, cursor: 'pointer',
            }}
          >{m}</button>
        ))}
      </div>

      {/* Location chips */}
      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 10 }}>
        {LOCS.map(l => (
          <button key={l} onClick={() => setLoc(l)} style={{
            padding: '2px 7px', fontFamily: 'var(--font-mono)', fontSize: 9,
            background: loc === l ? 'rgba(0,229,255,0.12)' : 'transparent',
            border: `1px solid ${loc === l ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.08)'}`,
            color: loc === l ? 'var(--accent-cyan)' : 'var(--text-dim)',
            borderRadius: 2, cursor: 'pointer',
          }}>{l}</button>
        ))}
      </div>

      {/* Sliders */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { lbl: 'BLOOM',  val: bloom, set: setBloom },
          { lbl: 'SHARPEN', val: sharp, set: setSharp },
        ].map(s => (
          <div key={s.lbl}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)', marginBottom: 4 }}>
              <span>{s.lbl}</span><span style={{ color: 'var(--accent-cyan)' }}>{s.val}%</span>
            </div>
            <input type="range" min={0} max={100} value={s.val}
              onChange={e => s.set(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent-cyan)' }}
            />
          </div>
        ))}
      </div>

      <button className="btn btn-red" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}>
        <Camera size={11} /> CAPTURE FRAME
      </button>
    </div>
  );
}
