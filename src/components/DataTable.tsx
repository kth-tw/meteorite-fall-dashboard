import { Meteorite } from '@/types';

interface DataTableProps {
  meteorites: Meteorite[];
}

function threatClass(threat: Meteorite['threat']): string {
  if (threat === 'EXTREME' || threat === 'HIGH') return 'hi';
  if (threat === 'MED') return 'md';
  return 'lo';
}

export default function DataTable({ meteorites }: DataTableProps) {
  return (
    <div id="data-panel" className="panel">
      <div className="panel-title">HISTORICAL IMPACT DATABASE</div>
      <div id="data-table-wrap">
        <table id="data-table">
          <thead>
            <tr>
              <th>ID</th><th>NAME</th><th>DISCOVERED</th>
              <th>ARRIVAL TIME</th><th>CLASS</th>
              <th>MASS(g)</th><th>LAT</th><th>LONG</th><th>THREAT</th>
            </tr>
          </thead>
          <tbody>
            {meteorites.map((m, i) => (
              <tr key={`${m.id}-${i}`}>
                <td>{m.id}</td>
                <td>{m.name}</td>
                <td>{m.discoveredAt || '—'}</td>
                <td>{m.arrivalTime || '—'}</td>
                <td className="col-class">{m.class}</td>
                <td className="col-mass">{m.mass ? m.mass.toLocaleString() : '—'}</td>
                <td>{m.lat ? m.lat.toFixed(2) : '—'}</td>
                <td>{m.lon ? m.lon.toFixed(2) : '—'}</td>
                <td className={`col-threat ${threatClass(m.threat)}`}>{m.threat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
