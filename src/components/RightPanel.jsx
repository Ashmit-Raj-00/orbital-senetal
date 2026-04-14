import React from 'react';
import { useDash } from '../context/DashboardContext';
import AlertsPanel       from './panels/AlertsPanel';
import IntelPanel        from './panels/IntelPanel';
import ArchivePanel      from './panels/ArchivePanel';
import SurveillancePanel from './panels/SurveillancePanel';
import SignalPanel       from './panels/SignalPanel';

export default function RightPanel() {
  const { activeTab } = useDash();

  return (
    <div className="right-panel">
      {/* Tab-driven upper panel */}
      {activeTab === 'GLOBAL OPS'    && <AlertsPanel />}
      {activeTab === 'INTELLIGENCE'  && <IntelPanel />}
      {activeTab === 'ARCHIVE'       && <ArchivePanel />}
      {activeTab === 'SURVEILLANCE'  && <SurveillancePanel />}

      {/* Signal panel always visible */}
      <SignalPanel />
    </div>
  );
}
