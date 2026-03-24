export interface Meteorite {
  id: string;
  name: string;
  year: number;
  discoveredAt: string;
  arrivalTime: string;
  class: string;
  mass: number;
  lat: number;
  lon: number;
  threat: 'EXTREME' | 'HIGH' | 'MED' | 'LOW';
}

export interface IncomingThreat {
  name: string;
  dist: string;
  vel: string;
  level: 'lv1' | 'lv2' | 'lv3' | 'lv4' | 'lv5';
  eta: string;
}
