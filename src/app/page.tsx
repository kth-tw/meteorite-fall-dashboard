import { METEORITES } from '@/lib/data';
import { Meteorite } from '@/types';
import Dashboard from '@/components/Dashboard';

async function fetchMeteorites(): Promise<Meteorite[]> {
  try {
    const res = await fetch(
      'https://data.nasa.gov/resource/gh4g-9sfh.json?$limit=50&$order=mass+DESC',
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return METEORITES;
    const raw = await res.json();
    return raw.slice(0, 30).map((m: { name?: string; year?: string; recclass?: string; mass?: string; reclat?: string; reclong?: string }) => {
      const mass = m.mass ? parseFloat(m.mass) : 0;
      const threat: Meteorite['threat'] =
        mass > 10_000_000 ? 'EXTREME' :
        mass > 1_000_000  ? 'HIGH' :
        mass > 100_000    ? 'MED' : 'LOW';
      return {
        name:  m.name ?? '—',
        year:  m.year ? new Date(m.year).getFullYear() : 0,
        class: m.recclass ?? '—',
        mass,
        lat:   m.reclat  ? parseFloat(m.reclat)  : 0,
        lon:   m.reclong ? parseFloat(m.reclong) : 0,
        threat,
      };
    });
  } catch {
    return METEORITES;
  }
}

export default async function Home() {
  const meteorites = await fetchMeteorites();
  return <Dashboard meteorites={meteorites} />;
}
