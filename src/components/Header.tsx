'use client';
import { useEffect, useState } from 'react';

const THREAT_LEVELS = ['EXTINCTION', 'CATASTROPHIC', 'EXTINCTION', 'CRITICAL', 'EXTINCTION'];

interface HeaderProps {
  objCount: number;
}

export default function Header({ objCount }: HeaderProps) {
  const [clock, setClock] = useState('--:--:-- UTC');
  const [threatIdx, setThreatIdx] = useState(0);

  useEffect(() => {
    const clockId = setInterval(() => {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const mm = String(now.getUTCMinutes()).padStart(2, '0');
      const ss = String(now.getUTCSeconds()).padStart(2, '0');
      setClock(`${hh}:${mm}:${ss} UTC`);
    }, 1000);

    const threatId = setInterval(() => {
      setThreatIdx(i => (i + 1) % THREAT_LEVELS.length);
    }, 4500);

    return () => {
      clearInterval(clockId);
      clearInterval(threatId);
    };
  }, []);

  return (
    <header id="header">
      <div id="header-logo">
        <div id="logo-icon">☄</div>
        <div id="title-block">
          <div id="main-title">METEORITE THREAT ASSESSMENT SYSTEM</div>
          <div id="sub-title">GLOBAL IMPACT MONITORING NETWORK · CLASSIFIED ALPHA</div>
        </div>
      </div>
      <div id="header-center">
        <div id="threat-level-badge">CURRENT THREAT LEVEL</div>
        <div id="threat-level-value">{THREAT_LEVELS[threatIdx]}</div>
      </div>
      <div id="header-right">
        <div id="clock">{clock}</div>
        <div>STATION ID: ALPHA-9 // SECTOR 7</div>
        <div>UPLINK: <span style={{ color: '#ff2200' }}>● ACTIVE</span></div>
        <div>OBJECTS TRACKED: <span style={{ color: '#ffcc00' }}>{objCount}</span></div>
      </div>
    </header>
  );
}
