import { METEORITES } from '@/lib/data';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  return <Dashboard meteorites={METEORITES} />;
}
