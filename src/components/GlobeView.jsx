import React, { useEffect, useRef, useState } from 'react';
import Globe from 'globe.gl';
import { useDash } from '../context/DashboardContext';
import { FLIGHTS, SATELLITES, generateArcs, generateSatPoints, generateSeismicPoints } from '../data/mockData';

export default function GlobeView() {
  const containerRef = useRef(null);
  const { globeRef, toggles } = useDash();

  const [arcs]     = useState(() => generateArcs(FLIGHTS, true));
  const [satPts]   = useState(() => generateSatPoints(SATELLITES));
  const [seismPts] = useState(() => generateSeismicPoints());

  useEffect(() => {
    if (globeRef.current || !containerRef.current) return;

    const g = Globe()(containerRef.current)
      .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-night.jpg')
      .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
      .backgroundColor('#030810')
      .arcColor('color')
      .arcDashLength(0.45)
      .arcDashGap(1.6)
      .arcDashAnimateTime(() => Math.random() * 4000 + 800)
      .arcAltitude(0.15)
      .arcStroke(0.3)
      .pointColor('color')
      .pointAltitude('altitude')
      .pointRadius('size')
      .pointResolution(24);

    g.controls().autoRotate = true;
    g.controls().autoRotateSpeed = 0.4;
    g.controls().enableZoom = true;
    g.pointOfView({ lat: 20, lng: -30, altitude: 2.4 });

    globeRef.current = g;
  }, [globeRef]);

  // Reactively update layers when toggles change
  useEffect(() => {
    if (!globeRef.current) return;
    globeRef.current.arcsData(toggles.flights ? arcs : []);
    const pts = [
      ...(toggles.sats    ? satPts   : []),
      ...(toggles.seismic ? seismPts : []),
    ];
    globeRef.current.pointsData(pts);
  }, [toggles, globeRef, arcs, satPts, seismPts]);

  return <div ref={containerRef} className="globe-container" />;
}
