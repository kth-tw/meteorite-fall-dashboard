export interface Meteorite {
  name: string;
  year: number;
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

export interface NasaMeteorite {
  name?: string;
  year?: string;
  recclass?: string;
  mass?: string;
  reclat?: string;
  reclong?: string;
}
