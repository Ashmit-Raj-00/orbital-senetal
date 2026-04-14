import React from 'react';
import { DashboardProvider } from './context/DashboardContext';
import GlobeView   from './components/GlobeView';
import Header      from './components/Header';
import Sidebar     from './components/Sidebar';
import MainArea    from './components/MainArea';
import RightPanel  from './components/RightPanel';
import Footer      from './components/Footer';
import './index.css';
import './App.css';

export default function App() {
  return (
    <DashboardProvider>
      <div className="app-shell">
        {/* 3D Globe canvas */}
        <GlobeView />

        {/* CRT scanline overlay */}
        <div className="scanline-overlay" style={{ zIndex: 5 }} />

        {/* HUD layer */}
        <div className="ui-layer">
          <Header />
          <Sidebar />
          <MainArea />
          <RightPanel />
          <Footer />
        </div>
      </div>
    </DashboardProvider>
  );
}
