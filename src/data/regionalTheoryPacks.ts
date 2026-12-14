import type { CountryCode } from '../types/app';

export interface StatutorySnapshot {
  speedSummary: string;
  bacLimit: string;
  demeritSystem: string;
  recentReform?: string;
  attributionNote?: string;
}

export const REGIONAL_STATUTORY_PACKS: Partial<Record<CountryCode, StatutorySnapshot>> = {
  uk: {
    speedSummary: '30 mph Urban (20 mph zones) • 60 mph Single • 70 mph Dual / Motorway',
    bacLimit: '0.08% (England/Wales/NI) • 0.05% (Scotland)',
    demeritSystem: '12 penalty points in 3 yrs = disqualification (6 pts in first 2 yrs)',
    attributionNote: 'Independent prep aligned with The Official Highway Code (DVSA).',
  },
  us: {
    speedSummary: '15 mph Blind/School • 25–35 mph Urban • 65–75 mph Interstate',
    bacLimit: '0.08% Standard (0.05% Utah) • 0.00%–0.02% Under 21',
    demeritSystem: 'State DMV point schedules (e.g. CA 4 pts/12m)',
  },
  au: {
    speedSummary: '40 km/h School Zone • 50 km/h Urban • 100–110 km/h Highway',
    bacLimit: '0.05% Full Licence • 0.00% Strict Zero for L / P1 / P2',
    demeritSystem: 'State demerit points (e.g. NSW 13 pts full / 4 pts P1)',
  },
  il: {
    speedSummary: '50 km/h Urban • 80–90 km/h Interurban • 110–120 km/h Expressway',
    bacLimit: '0.05% Standard • 0.01% Young (<24) / New / Commercial',
    demeritSystem: 'Nekudot: 12–22 basic course • 24–36 adv • 36 pts = 3m ban',
    recentReform: 'Mandatory intercity daytime headlights Nov 1 – Mar 31 & 2-year Rishion Yarok accompaniment.',
    attributionNote: 'Built with public Israeli MoTRS open data (data.gov.il, CC BY).',
  },
  eu: {
    speedSummary: '50 km/h Urban • 80–100 km/h Rural • 130 km/h Motorway (110 rain FR)',
    bacLimit: '0.05% Standard • 0.00‰ DE Probezeit / <21 • 0.02% FR Novice',
    demeritSystem: 'DE Flensburg 8 pts = ban • FR 12 pts (6 pts probatoire)',
  },
  nz: {
    speedSummary: '50 km/h Urban • 100 km/h Open Road • 40 km/h School • 30 km/h Roadworks',
    bacLimit: '0.05% Full (20+) • 0.00% ALL Learner & Restricted (Jan 2027 reform)',
    demeritSystem: '100 demerit points in 2 years = 3-month suspension',
    recentReform: 'Oct 1, 2026: 1.5m cyclist/horse passing & give way to buses ≤60 km/h. Jan 25, 2027: Full practical test scrapped; 0.00% BAC for all Learner/Restricted.',
    attributionNote: 'Original study items aligned with NZTA Waka Kotahi Road Code.',
  },
  sg: {
    speedSummary: '50 km/h Urban • 70–80 km/h Arterial • 90 km/h Expressway (40 School)',
    bacLimit: '80 mg/100ml (cutting to 30 mg/100ml & 15 µg breath on Mar 1, 2027)',
    demeritSystem: 'DIPS 2027: 18 pts/24m suspension (12 pts probation from Jan 1, 2027)',
    recentReform: '2027 Overhaul: DIPS cap tightened from 24→18 pts (Jan 2027) and legal BAC tightened to 30 mg/15 µg (Mar 2027).',
  },
  baltics: {
    speedSummary: '20 km/h Living Zone • 50 km/h Urban • 90 km/h Rural (80 winter) • 110 Summer',
    bacLimit: '0.02% Estonia / Latvia (0.05% exp) • 0.00% Novice/Pro Lithuania',
    demeritSystem: 'EE Traffic Safety cap: max 1 error allowed in safety category',
    recentReform: '24/7 year-round dipped headlights & winter tyres Dec 1 – Mar 1 (≥3 mm tread).',
  },
  ae: {
    speedSummary: '40–80 km/h Urban • 100–120 km/h Highway (Dubai/Abu Dhabi corridors)',
    bacLimit: '0.00% Strict Zero Tolerance Nationwide',
    demeritSystem: '24 Black Points within 12 months = licence confiscation',
    recentReform: 'Federal Decree-Law No. 14/2024 (eff. Mar 29, 2025): Min driving age lowered 18→17, autonomous/EV rules, jaywalking ban on >80 km/h roads.',
  },
  qa: {
    speedSummary: '50–80 km/h Urban • 100–120 km/h Highway (minimum speed rules apply)',
    bacLimit: '0.00% Strict Zero Tolerance',
    demeritSystem: 'Tiered Black Points: 14 (3m) → 12 (6m) → 10 (9m) → 8 (1y) → 6 (cancel)',
    recentReform: 'Traffic Law No. 19 of 2026 (eff. Dec 19, 2026): Motorcycle age 18→21, temp Qatari permit at 17, slow highway driving & pedestrian signal fines.',
  },
  sa: {
    speedSummary: '40 km/h School • 50–80 km/h Urban • 120 km/h Hwy • 140 km/h Smart Corridors',
    bacLimit: '0.00% Strict Zero Tolerance',
    demeritSystem: '24 Black Points = suspension; Saher >5 km/h bracket on 140 km/h corridors',
  },
  kw_bh: {
    speedSummary: '45–60 km/h Urban • 80–120 km/h Expressway',
    bacLimit: '0.00% Strict Zero Tolerance',
    demeritSystem: 'Hard-shoulder driving & red-light running carry severe fines & impoundment',
  },
  nordic: {
    speedSummary: '30–50 km/h Urban • 80 km/h Rural • 110–130 km/h Motorway',
    bacLimit: '0.02% (0.2‰) Norway • 0.05% Denmark',
    demeritSystem: 'NO Prikksystemet: 8 pts in 3 yrs = 6m ban; 14-day exam fail freeze',
  },
  lu: {
    speedSummary: '50 km/h Urban • 90 km/h Rural • 130 km/h Motorway (110 rain)',
    bacLimit: '0.05% General • 0.02% Novice (2 yrs) & Commercial',
    demeritSystem: '12-point deductive licence (0 pts = 12m ban + 5-day Colmar-Berg course)',
  },
  cy: {
    speedSummary: '50 km/h Urban • 80 km/h Rural • 100 km/h Motorway (65 km/h minimum)',
    bacLimit: '0.05% (22 µg/100ml breath) • 0.02% Novice/Young',
    demeritSystem: '16 penalty points cap (raised from 12 on Feb 1, 2025)',
    recentReform: 'Feb 1, 2025: Penalty point threshold raised 12→16. Sep 14, 2026: Minimum 10 licensed driving lessons mandatory.',
  },
  pl_cz: {
    speedSummary: '20 km/h Living • 50 km/h Urban • 90 km/h Rural • 130–140 km/h Hwy (150 CZ D3)',
    bacLimit: '0.00‰ Strict Zero Czechia • 0.2‰ Poland',
    demeritSystem: 'PL: 24 pts (20 novice) • CZ: 12 pts = 1-yr ban; weighted 1/2/3/4-pt Qs',
    recentReform: 'CZ Sep 2025: 24 new hazard video Qs & 150 km/h D3 pilot. PL 2026: Point-reduction courses barred for severe offenses.',
    attributionNote: 'Aligned with WORD Poland & Czech MDČR (etesty.md.gov.cz) public feeds.',
  },
};
