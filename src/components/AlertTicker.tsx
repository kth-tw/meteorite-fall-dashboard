import { ALERTS } from '@/lib/data';

export default function AlertTicker() {
  const text = ALERTS.join('   ///   ');
  return (
    <div id="ticker-bar">
      <div id="ticker-label">⚠ ALERT FEED</div>
      <div id="ticker-inner">
        <div id="ticker-text">{text}</div>
      </div>
    </div>
  );
}
