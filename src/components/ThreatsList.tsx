import { INCOMING_THREATS } from '@/lib/data';
import { formatDist } from '@/lib/data';

export default function ThreatsList() {
  return (
    <div id="threats-panel" className="panel">
      <div className="panel-title">
        INCOMING THREATS <span className="blink" style={{ color: '#ff0000' }}>▲</span>
      </div>
      <div id="threats-list">
        {INCOMING_THREATS.map(t => (
          <div
            key={t.name}
            className="threat-item"
            title={`${t.name} | Distance: ${t.dist} | Velocity: ${t.vel} | ETA: ${t.eta}`}
          >
            <div className={`threat-level-dot ${t.level}`} title="Threat Level" />
            <div className="threat-name">{t.name}</div>
            <div className="threat-dist">{formatDist(t.dist)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
