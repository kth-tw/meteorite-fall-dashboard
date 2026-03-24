'use client';
import { useEffect, useState } from 'react';
import { Meteorite } from '@/types';
import { INCOMING_THREATS } from '@/lib/data';
import StarField from './StarField';
import ParticleSystem from './ParticleSystem';
import RadarScanner from './RadarScanner';
import DangerRing from './DangerRing';
import TrajectoryMap from './TrajectoryMap';
import Header from './Header';
import ThreatsList from './ThreatsList';
import DataTable from './DataTable';
import Countdown from './Countdown';
import AlertTicker from './AlertTicker';

interface DashboardProps {
  meteorites: Meteorite[];
}

export default function Dashboard({ meteorites }: DashboardProps) {
  const [shakeStyle, setShakeStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const shakeId = setInterval(() => {
      setShakeStyle({
        transform: `translate(${(Math.random() - 0.5) * 6}px,${(Math.random() - 0.5) * 4}px)`,
      });
      setTimeout(() => setShakeStyle({}), 120);
    }, 6000);
    return () => clearInterval(shakeId);
  }, []);

  const objCount = meteorites.length + INCOMING_THREATS.length;

  return (
    <>
      {/* Background layers */}
      <StarField />
      <ParticleSystem />
      <div id="scanlines" />
      <div id="vignette" />
      <div id="noise" />

      {/* Glitch lines */}
      <div className="glitch-line" />
      <div className="glitch-line" />
      <div className="glitch-line" />

      {/* Corner HUD decorations */}
      <div className="corner corner-tl" />
      <div className="corner corner-tr" />
      <div className="corner corner-bl" />
      <div className="corner corner-br" />

      {/* Main app */}
      <div id="app" style={shakeStyle}>
        <div id="alert-banner">
          ⚠ CRITICAL ALERT — MULTIPLE METEORITE IMPACTS IMMINENT — EVACUATE IMPACT ZONES IMMEDIATELY — THREAT LEVEL: EXTINCTION CLASS ⚠
        </div>

        <Header objCount={objCount} />

        <div id="main-grid">
          <RadarScanner />

          <div id="threat-panel" className="panel">
            <div className="panel-title">PRIMARY THREAT ASSESSMENT</div>
            <DangerRing />
            <Countdown />
          </div>

          <TrajectoryMap />
          <ThreatsList />
          <DataTable meteorites={meteorites} />
        </div>

        <AlertTicker />
      </div>
    </>
  );
}
