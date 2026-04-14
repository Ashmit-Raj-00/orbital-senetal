import React, { useEffect, useRef, useMemo } from 'react';
import Globe from 'globe.gl';
import { useDash } from '../context/DashboardContext';
import { VESSEL_TYPE_COLOR } from '../services/maritime';

export default function GlobeView() {
  const containerRef = useRef(null);
  const {
    globeRef, toggles,
    liveFlights, liveStations, liveStarlink, liveMilitary,
    liveISS, liveJamming, liveMaritime,
    flyTo, setSelectedFlight, setSelectedSat,
  } = useDash();

  // ── Init globe once ───────────────────────────────
  useEffect(() => {
    if (globeRef.current || !containerRef.current) return;

    const g = Globe()(containerRef.current)
      .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-night.jpg')
      .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
      .backgroundColor('#030810')
      // ── Arcs (flight paths) ──
      .arcsData([])
      .arcColor('color')
      .arcDashLength(0.4)
      .arcDashGap(1.8)
      .arcDashAnimateTime(() => Math.random() * 5000 + 1000)
      .arcAltitude(0.1)
      .arcStroke(0.25)
      .arcLabel(d => `<div style="font:11px 'Share Tech Mono',monospace;color:#00e5ff;padding:4px 8px;background:rgba(3,8,16,0.9);border:1px solid rgba(0,229,255,0.3)">${d.callsign}</div>`)
      // ── Points (sats, seismic, vessels) ──
      .pointsData([])
      .pointColor('color')
      .pointAltitude('altitude')
      .pointRadius('size')
      .pointResolution(16)
      .pointLabel(d => `<div style="font:11px 'Share Tech Mono',monospace;padding:4px 8px;background:rgba(3,8,16,0.9);border:1px solid rgba(0,229,255,0.3);color:${d.color}">${d.name || d.callsign || ''}</div>`)
      // ── Custom HTML markers (aircraft icons) ──
      .htmlElementsData([])
      .htmlElement(d => {
        const el = document.createElement('div');
        el.style.cssText = `
          width:14px;height:14px;cursor:pointer;
          transform:rotate(${d.heading || 0}deg);
          filter:drop-shadow(0 0 4px ${d.color});
          transition:transform 1s linear;
        `;
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="${d.color}" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>`;
        el.onclick = () => {
          flyTo(d.lat, d.lng, 0.5);
          // Pass to context
          if (d.source === 'opensky') window.__selectFlight?.(d);
          if (d.source === 'celestrak') window.__selectSat?.(d);
        };
        return el;
      })
      .htmlAltitude(d => (d.altitude || 0) / 1_000_000);

    g.controls().autoRotate      = true;
    g.controls().autoRotateSpeed = 0.35;
    g.controls().enableZoom      = true;
    g.pointOfView({ lat: 20, lng: -30, altitude: 2.4 });

    globeRef.current = g;
  }, [globeRef, flyTo]);

  // ── Arc data: real OpenSky flights as animated arcs ──
  useEffect(() => {
    if (!globeRef.current) return;
    if (!toggles.flights || liveFlights.length === 0) {
      globeRef.current.arcsData([]);
      return;
    }
    // Build short arcs from current position in heading direction
    const arcs = liveFlights.slice(0, 300).map(f => {
      const rad  = (f.heading * Math.PI) / 180;
      const dist = 0.03; // arc length in degrees
      return {
        ...f,
        startLat: f.lat,
        startLng: f.lng,
        endLat:   f.lat + Math.cos(rad) * dist * 3,
        endLng:   f.lng + Math.sin(rad) * dist * 3,
        color:    '#00e5ff',
      };
    });
    globeRef.current.arcsData(arcs);
  }, [toggles.flights, liveFlights, globeRef]);

  // ── Point data: sats + seismic + maritime + GPS jam + ISS ──
  useEffect(() => {
    if (!globeRef.current) return;
    const pts = [];

    // CelesTrak stations (ISS, CSS…)
    if (toggles.sats) {
      liveStations.forEach(s => pts.push({ ...s, size: 0.35, altitude: Math.min(s.alt / 6371, 0.25), color: '#00ff66' }));
    }
    // Starlink
    if (toggles.starlink) {
      liveStarlink.forEach(s => pts.push({ ...s, size: 0.12, altitude: Math.min(s.alt / 6371, 0.1), color: '#00cc88' }));
    }
    // Military sats
    if (toggles.military) {
      liveMilitary.forEach(s => pts.push({ ...s, size: 0.2, altitude: Math.min(s.alt / 6371, 0.35), color: '#ff6600' }));
    }
    // ISS real position
    if (liveISS) {
      pts.push({ ...liveISS, name: 'ISS', size: 0.55, altitude: liveISS.alt / 6371, color: '#ffdd00' });
    }
    // GPS Jamming zones
    if (toggles.gpsjam) {
      liveJamming.forEach(z => pts.push({ ...z, size: 0.4, altitude: 0.005, color: z.color }));
    }
    // Maritime vessels
    if (toggles.maritime) {
      liveMaritime.forEach(v => pts.push({ ...v, size: 0.25, altitude: 0.001, color: v.color }));
    }

    globeRef.current.pointsData(pts);
  }, [
    toggles, globeRef,
    liveStations, liveStarlink, liveMilitary, liveISS,
    liveJamming, liveMaritime,
  ]);

  // ── HTML aircraft markers ──────────────────────────
  useEffect(() => {
    if (!globeRef.current) return;
    if (!toggles.flights || liveFlights.length === 0) {
      globeRef.current.htmlElementsData([]);
      return;
    }
    // Show a limited number as HTML icons for performance
    const markers = liveFlights.slice(0, 200).map(f => ({ ...f, color: '#00e5ff' }));
    globeRef.current.htmlElementsData(markers);
  }, [toggles.flights, liveFlights, globeRef]);

  return <div ref={containerRef} className="globe-container" />;
}
