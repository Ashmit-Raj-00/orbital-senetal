import React, { useState } from 'react';
import { Search, MapPin, Bell, Settings, Wifi, RefreshCw } from 'lucide-react';
import { useDash, TABS } from '../context/DashboardContext';
import { ALERTS } from '../data/mockData';

export default function Header() {
  const { activeTab, setActiveTab, flyTo, resetView } = useDash();
  const [search, setSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      // Parse coords like "35.68,139.69" or fly to random
      const parts = search.split(',').map(Number);
      if (parts.length === 2 && !parts.some(isNaN)) {
        flyTo(parts[0], parts[1], 1.2);
      }
      setSearch('');
    }
  };

  return (
    <header className="top-header">
      {/* Brand */}
      <div className="logo" onClick={resetView} title="Reset view">
        ORBITAL <span>SENTINEL</span>
      </div>

      {/* Vertical divider */}
      <div style={{ width: 1, height: 28, background: 'rgba(0,229,255,0.15)', flexShrink: 0 }} />

      {/* Main Nav */}
      <nav className="nav-bar">
        {TABS.map(tab => (
          <button key={tab} className={`nav-btn ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </nav>

      {/* Right side */}
      <div className="header-right">
        {/* System status */}
        <div className="sys-status-strip">
          <div className="dot green" style={{ animation: 'blink 2s step-start infinite' }} />
          <span>SENTINEL_09 ONLINE</span>
        </div>

        {/* Search */}
        <div className="search-wrap">
          <Search />
          <input
            className="search-input"
            placeholder="LAT,LNG or SAT ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

        {/* Icon buttons */}
        <button className="hdr-icon-btn" onClick={() => flyTo(34.0522, -118.2437, 1.2)} title="Home base">
          <MapPin size={16} />
        </button>

        {/* Notification bell */}
        <div style={{ position: 'relative' }}>
          <button className="hdr-icon-btn" onClick={() => setNotifOpen(p => !p)} title="Alerts">
            <Bell size={16} />
            <span style={{ position: 'absolute', top: 0, right: 0, width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-red)', boxShadow: 'var(--glow-red)' }} />
          </button>
          {notifOpen && (
            <div style={{ position: 'absolute', top: '130%', right: 0, width: 280, zIndex: 100, background: 'var(--bg-900)', border: '1px solid var(--panel-border)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }} className="animate-fadein">
              <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--panel-border)', font: 'bold 10px var(--font-mono)', color: 'var(--text-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between' }}>
                ACTIVE ALERTS
                <span style={{ color: 'var(--accent-red)', fontFamily: 'var(--font-mono)', fontSize: 10 }}>{ALERTS.length}</span>
              </div>
              <div style={{ padding: 8 }}>
                {ALERTS.map(a => (
                  <div key={a.id} className={`alert-card ${a.level}`}>
                    <div className={`alert-card-title text-${a.level}`}>{a.title}</div>
                    <div className="alert-card-desc">{a.msg}</div>
                    <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', marginTop: 4 }}>{a.ts} UTC</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button className="hdr-icon-btn" title="Settings">
          <Settings size={16} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Wifi size={14} style={{ color: 'var(--accent-green)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-dim)' }}>UPLINK</span>
        </div>
      </div>
    </header>
  );
}
