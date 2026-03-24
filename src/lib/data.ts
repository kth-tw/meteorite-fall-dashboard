import { Meteorite, IncomingThreat } from '@/types';

export const METEORITES: Meteorite[] = [
  { id: 'MTR-001', name: 'Hoba',           year: 1920, discoveredAt: '1920-04-12', arrivalTime: '1920-04-12T03:47:00Z', class: 'Iron IAB',       mass: 60000000,  lat: -19.58, lon: 17.97,   threat: 'EXTREME' },
  { id: 'MTR-002', name: 'Cape York',       year: 1818, discoveredAt: '1818-05-20', arrivalTime: '1818-05-20T11:15:00Z', class: 'Iron IIIAB',     mass: 58200000,  lat: 76.13,  lon: -64.93,  threat: 'HIGH'    },
  { id: 'MTR-003', name: 'Campo del Cielo', year: 1576, discoveredAt: '1576-09-03', arrivalTime: '1576-09-03T08:22:00Z', class: 'Iron IAB',       mass: 50000000,  lat: -27.46, lon: -61.70,  threat: 'HIGH'    },
  { id: 'MTR-004', name: 'Canyon Diablo',   year: 1891, discoveredAt: '1891-11-21', arrivalTime: '1891-11-21T16:08:00Z', class: 'Iron IAB',       mass: 30000000,  lat: 35.03,  lon: -111.02, threat: 'HIGH'    },
  { id: 'MTR-005', name: 'Gibeon',          year: 1836, discoveredAt: '1836-03-07', arrivalTime: '1836-03-07T05:30:00Z', class: 'Iron IVA',       mass: 26000000,  lat: -25.50, lon: 18.00,   threat: 'MED'     },
  { id: 'MTR-006', name: 'Mundrabilla',     year: 1911, discoveredAt: '1911-02-14', arrivalTime: '1911-02-14T19:44:00Z', class: 'Iron IAB',       mass: 24000000,  lat: -30.78, lon: 127.55,  threat: 'MED'     },
  { id: 'MTR-007', name: 'Sikhote-Alin',   year: 1947, discoveredAt: '1947-02-12', arrivalTime: '1947-02-12T10:38:00Z', class: 'Iron IIAB',      mass: 23000000,  lat: 46.16,  lon: 134.66,  threat: 'HIGH'    },
  { id: 'MTR-008', name: 'Willamette',      year: 1902, discoveredAt: '1902-07-29', arrivalTime: '1902-07-29T07:12:00Z', class: 'Iron IIIAB',     mass: 14100000,  lat: 45.39,  lon: -122.73, threat: 'MED'     },
  { id: 'MTR-009', name: 'Chaco',           year: 1969, discoveredAt: '1969-12-05', arrivalTime: '1969-12-05T22:55:00Z', class: 'Iron IA',        mass: 13700000,  lat: -27.46, lon: -61.70,  threat: 'MED'     },
  { id: 'MTR-010', name: 'Bacubirito',      year: 1863, discoveredAt: '1863-08-18', arrivalTime: '1863-08-18T13:27:00Z', class: 'Iron Ungrouped', mass: 22000000,  lat: 26.74,  lon: -108.36, threat: 'MED'     },
  { id: 'MTR-011', name: 'Mbosi',           year: 1930, discoveredAt: '1930-06-24', arrivalTime: '1930-06-24T04:51:00Z', class: 'Iron Ungrouped', mass: 16000000,  lat: -8.94,  lon: 33.22,   threat: 'LOW'     },
  { id: 'MTR-012', name: 'Agpalilik',       year: 1963, discoveredAt: '1963-09-01', arrivalTime: '1963-09-01T14:09:00Z', class: 'Iron IIIAB',     mass: 20100000,  lat: 76.00,  lon: -64.93,  threat: 'LOW'     },
  { id: 'MTR-013', name: 'Armanty',         year: 1898, discoveredAt: '1898-10-10', arrivalTime: '1898-10-10T09:33:00Z', class: 'Iron IIIE',      mass: 28000000,  lat: 47.00,  lon: 85.00,   threat: 'HIGH'    },
  { id: 'MTR-014', name: 'Chupaderos',      year: 1852, discoveredAt: '1852-03-30', arrivalTime: '1852-03-30T18:20:00Z', class: 'Iron IIIAB',     mass: 24300000,  lat: 28.18,  lon: -105.24, threat: 'MED'     },
  { id: 'MTR-015', name: 'Morasko',         year: 1914, discoveredAt: '1914-07-11', arrivalTime: '1914-07-11T02:48:00Z', class: 'Iron IAB',       mass: 392000,    lat: 52.48,  lon: 16.90,   threat: 'LOW'     },
  { id: 'MTR-016', name: 'Murnpeowie',      year: 1910, discoveredAt: '1910-01-06', arrivalTime: '1910-01-06T21:16:00Z', class: 'Iron IIIAB',     mass: 1530000,   lat: -29.61, lon: 139.98,  threat: 'LOW'     },
  { id: 'MTR-017', name: 'Tucson',          year: 1851, discoveredAt: '1851-11-22', arrivalTime: '1851-11-22T06:04:00Z', class: 'Iron Ungrouped', mass: 688000,    lat: 32.22,  lon: -110.93, threat: 'LOW'     },
  { id: 'MTR-018', name: 'Brenham',         year: 1882, discoveredAt: '1882-04-17', arrivalTime: '1882-04-17T15:39:00Z', class: 'Pallasite PMG',  mass: 2200000,   lat: 37.76,  lon: -99.05,  threat: 'MED'     },
  { id: 'MTR-019', name: 'Fukang',          year: 2000, discoveredAt: '2000-03-09', arrivalTime: '2000-03-09T23:11:00Z', class: 'Pallasite PMG',  mass: 1003000,   lat: 44.26,  lon: 87.97,   threat: 'LOW'     },
  { id: 'MTR-020', name: 'Chelyabinsk',     year: 2013, discoveredAt: '2013-02-15', arrivalTime: '2013-02-15T09:20:26Z', class: 'LL5',            mass: 12000000,  lat: 54.82,  lon: 61.12,   threat: 'EXTREME' },
  { id: 'MTR-021', name: 'Tunguska',        year: 1908, discoveredAt: '1908-06-30', arrivalTime: '1908-06-30T00:14:00Z', class: 'Comet/Asteroid', mass: 600000000, lat: 60.90,  lon: 101.90,  threat: 'EXTREME' },
  { id: 'MTR-022', name: 'Peekskill',       year: 1992, discoveredAt: '1992-10-09', arrivalTime: '1992-10-09T23:48:00Z', class: 'H6',             mass: 12600,     lat: 41.48,  lon: -73.92,  threat: 'LOW'     },
  { id: 'MTR-023', name: 'Tagish Lake',     year: 2000, discoveredAt: '2000-01-18', arrivalTime: '2000-01-18T16:43:00Z', class: 'C2-ungrouped',   mass: 10000000,  lat: 59.72,  lon: -134.52, threat: 'HIGH'    },
  { id: 'MTR-024', name: 'Almahata Sitta',  year: 2008, discoveredAt: '2008-10-07', arrivalTime: '2008-10-07T02:46:00Z', class: 'Ureilite',       mass: 10500,     lat: 22.04,  lon: 32.53,   threat: 'LOW'     },
  { id: 'MTR-025', name: 'Osceola',         year: 1934, discoveredAt: '1934-08-01', arrivalTime: '1934-08-01T11:58:00Z', class: 'Iron IIIAB',     mass: 2065000,   lat: 27.73,  lon: -82.87,  threat: 'MED'     },
];

export const INCOMING_THREATS: IncomingThreat[] = [
  { name: '2026-XD7',  dist: '142,300 km',    vel: '28.4 km/s', level: 'lv5', eta: '04:22:37' },
  { name: '2026-RF9',  dist: '286,100 km',    vel: '19.2 km/s', level: 'lv5', eta: '07:14:02' },
  { name: '2025-TH44', dist: '455,000 km',    vel: '22.7 km/s', level: 'lv4', eta: '11:38:59' },
  { name: '2026-WQ3',  dist: '620,500 km',    vel: '31.0 km/s', level: 'lv4', eta: '18:02:11' },
  { name: '2024-AZ2',  dist: '891,200 km',    vel: '15.5 km/s', level: 'lv3', eta: '1d 04:17' },
  { name: '2026-BA12', dist: '1,240,000 km',  vel: '40.2 km/s', level: 'lv3', eta: '1d 12:44' },
  { name: '2023-QM8',  dist: '2,100,000 km',  vel: '12.8 km/s', level: 'lv2', eta: '3d 07:55' },
  { name: '2025-CE16', dist: '4,500,000 km',  vel: '18.9 km/s', level: 'lv2', eta: '5d 22:10' },
  { name: '2026-GH1',  dist: '8,800,000 km',  vel: '24.1 km/s', level: 'lv1', eta: '12d 14:00'},
  { name: '2022-JK55', dist: '15,200,000 km', vel: '9.3 km/s',  level: 'lv1', eta: '24d 08:37'},
];

export const ALERTS: string[] = [
  '⚠ OBJECT 2026-XD7 TRAJECTORY CONFIRMED — DIRECT EARTH IMPACT — ALL AGENCIES NOTIFIED',
  '☄ CHELYABINSK-CLASS IMPACTOR DETECTED ENTERING INNER SOLAR SYSTEM — TRACKING PRIORITY ALPHA',
  '⚠ EVACUATION ORDER ISSUED FOR SECTORS 4, 7, AND 12 — ESTIMATED IMPACT RADIUS: 2,400 KM',
  '☄ DEFLECTION MISSION LAUNCH WINDOW CLOSES IN 04:22:37 — PROBABILITY OF SUCCESS: 3.7%',
  '⚠ SEISMIC PRE-SHOCKS DETECTED — PREPARE FOR ATMOSPHERIC ENTRY SHOCKWAVE',
  '☄ SECONDARY OBJECT 2026-RF9 HAS SPLIT INTO 4 FRAGMENTS — IMPACT PATTERN REVISED',
  '⚠ GLOBAL COMMUNICATION DISRUPTION EXPECTED — SOLAR WIND DISTURBANCE: SEVERE',
  '☄ ALL DEEP SPACE TRACKING STATIONS CONFIRM: NO VIABLE DEFLECTION OPTIONS REMAIN',
  '⚠ EMERGENCY BUNKER SYSTEMS ACTIVATED WORLDWIDE — CAPACITY: 0.02% OF POPULATION',
  '☄ KINETIC IMPACTOR MISSION DELTA-9 FAILED TO ACHIEVE REQUIRED VELOCITY — IMPACT UNCHANGED',
  '⚠ ATMOSPHERIC BURN-UP PROBABILITY: 2.1% — SURFACE IMPACT: 97.9%',
  '☄ INTERNATIONAL EMERGENCY COUNCIL CONVENING — CLASSIFIED RESPONSE PROTOCOLS IN EFFECT',
];

export function formatDist(raw: string): string {
  const n = parseInt(raw.replace(/,/g, '').replace(' km', ''), 10);
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M km';
  if (n >= 1_000)     return (n / 1_000).toFixed(0) + 'k km';
  return n + ' km';
}
