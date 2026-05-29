/* ─────────────────────────────────────────────────────────────────────
   weatherData.js  –  Simulated but internally-consistent ENSO data
   ─────────────────────────────────────────────────────────────────── */

// ── Phase definitions ────────────────────────────────────────────────
export const PHASES = [
  { id: 'el_nino',  label: 'El Niño',  color: '#ef4444' },
  { id: 'la_nina',  label: 'La Niña',  color: '#3b82f6' },
  { id: 'neutral',  label: 'Neutral',  color: '#94a3b8' },
];

export const INTENSITIES = [
  { id: 'weak',     label: 'Weak',     multiplier: 0.4 },
  { id: 'moderate', label: 'Moderate', multiplier: 0.7 },
  { id: 'strong',   label: 'Strong',   multiplier: 1.0 },
  { id: 'extreme',  label: 'Extreme',  multiplier: 1.4 },
];

export const RISK_LEVELS = [
  { id: 'conservative', label: 'Conservative', icon: '🛡️' },
  { id: 'moderate',     label: 'Moderate',     icon: '⚖️' },
  { id: 'aggressive',   label: 'Aggressive',   icon: '🔥' },
];

export const HORIZONS = [
  { id: '1M',  label: '1 Month',  months: 1 },
  { id: '3M',  label: '3 Months', months: 3 },
  { id: '6M',  label: '6 Months', months: 6 },
  { id: '1Y',  label: '1 Year',   months: 12 },
];

// ── Sector base performance during ENSO phases (annualised %) ───────
// Positive = outperform during that phase
const SECTOR_ENSO_MAP = {
  el_nino: {
    Energy:        { base:  8.2, ticker: 'XLE',  rationale: 'Warmer winters cut nat-gas demand but oil refinery margins rise on volatility' },
    Agriculture:   { base: 12.4, ticker: 'DBA',  rationale: 'Droughts in SE Asia / Australia lift grain & sugar prices' },
    Utilities:     { base:  5.1, ticker: 'XLU',  rationale: 'Higher cooling demand in summer; defensive rotation' },
    Materials:     { base: -3.8, ticker: 'XLB',  rationale: 'Mining disruption from South American flooding' },
    'Cons. Staples':{ base:  6.7, ticker: 'XLP',  rationale: 'Food inflation benefits packaged-goods companies' },
    Technology:    { base:  4.2, ticker: 'XLK',  rationale: 'Low direct weather exposure; benefits from defensive rotation' },
    Financials:    { base: -1.4, ticker: 'XLF',  rationale: 'Higher catastrophe insurance claims pressure margins' },
    Healthcare:    { base:  3.5, ticker: 'XLV',  rationale: 'Defensive play; tropical disease uptick adds pharma upside' },
    Industrials:   { base: -2.1, ticker: 'XLI',  rationale: 'Supply-chain disruption from extreme weather events' },
    'Real Estate': { base: -4.5, ticker: 'XLRE', rationale: 'Increased property damage and higher insurance premiums' },
    'Comm. Services':{ base: 1.8, ticker: 'XLC', rationale: 'Minimal direct exposure; slight ad-spend reallocation' },
  },
  la_nina: {
    Energy:        { base: 11.6, ticker: 'XLE',  rationale: 'Colder winters spike heating demand; hurricane disruption to Gulf refineries' },
    Agriculture:   { base: -4.2, ticker: 'DBA',  rationale: 'Better US Midwest yields depress grain prices' },
    Utilities:     { base:  7.3, ticker: 'XLU',  rationale: 'Heating demand surge; stable regulated revenues' },
    Materials:     { base:  5.9, ticker: 'XLB',  rationale: 'Post-hurricane reconstruction boosts materials demand' },
    'Cons. Staples':{ base:  2.1, ticker: 'XLP',  rationale: 'Neutral; lower food inflation offsets defensive appeal' },
    Technology:    { base:  3.8, ticker: 'XLK',  rationale: 'Slight drag from supply-chain disruptions in Asia' },
    Financials:    { base:  4.6, ticker: 'XLF',  rationale: 'Rate hikes on inflation fear boost bank net interest margins' },
    Healthcare:    { base:  2.9, ticker: 'XLV',  rationale: 'Lower tropical disease burden; still defensive' },
    Industrials:   { base:  6.2, ticker: 'XLI',  rationale: 'Reconstruction & infrastructure spending post-storms' },
    'Real Estate': { base: -2.8, ticker: 'XLRE', rationale: 'Hurricane damage concentrated in coastal markets' },
    'Comm. Services':{ base: -0.5, ticker: 'XLC', rationale: 'Ad spend dips as consumer sentiment weakens in storm regions' },
  },
  neutral: {
    Energy:        { base: 3.2, ticker: 'XLE',  rationale: 'Normal seasonal patterns; no weather-driven catalyst' },
    Agriculture:   { base: 1.5, ticker: 'DBA',  rationale: 'Stable yields and predictable commodity pricing' },
    Utilities:     { base: 2.8, ticker: 'XLU',  rationale: 'Baseline demand; no extreme weather premium' },
    Materials:     { base: 2.1, ticker: 'XLB',  rationale: 'Steady construction activity' },
    'Cons. Staples':{ base: 2.4, ticker: 'XLP',  rationale: 'Normal consumer spending patterns' },
    Technology:    { base: 5.5, ticker: 'XLK',  rationale: 'Market leadership returns; growth over defensives' },
    Financials:    { base: 3.1, ticker: 'XLF',  rationale: 'Stable rate environment supports lending' },
    Healthcare:    { base: 3.0, ticker: 'XLV',  rationale: 'Consistent healthcare demand' },
    Industrials:   { base: 3.5, ticker: 'XLI',  rationale: 'Normal capex cycle' },
    'Real Estate': { base: 2.0, ticker: 'XLRE', rationale: 'Stable property markets' },
    'Comm. Services':{ base: 3.3, ticker: 'XLC', rationale: 'Normal advertising demand' },
  },
};

// ── Derive tickers for the current phase/intensity/risk/horizon ─────
export function getSectorData(phase, intensity, risk, horizon) {
  const phaseData = SECTOR_ENSO_MAP[phase] || SECTOR_ENSO_MAP.neutral;
  const intMult = (INTENSITIES.find(i => i.id === intensity) || INTENSITIES[1]).multiplier;
  const horizonObj = HORIZONS.find(h => h.id === horizon) || HORIZONS[2];

  // Risk multiplier: conservative = dampened, aggressive = amplified
  const riskMult = risk === 'conservative' ? 0.55 : risk === 'aggressive' ? 1.45 : 1.0;

  return Object.entries(phaseData).map(([sector, d]) => {
    const rawReturn = d.base * intMult * riskMult * (horizonObj.months / 12);
    const adjustedReturn = Math.round(rawReturn * 100) / 100;
    const volatility = Math.abs(adjustedReturn) * (0.8 + Math.random() * 0.6);
    const sharpe = volatility > 0 ? adjustedReturn / volatility : 0;

    return {
      sector,
      ticker: d.ticker,
      expectedReturn: adjustedReturn,
      volatility: Math.round(volatility * 100) / 100,
      sharpe: Math.round(sharpe * 100) / 100,
      signal: adjustedReturn > 3 ? 'bullish' : adjustedReturn < -1 ? 'bearish' : 'neutral',
      rationale: d.rationale,
      conviction: Math.min(99, Math.round(Math.abs(adjustedReturn) * 8 + 20)),
    };
  }).sort((a, b) => Math.abs(b.expectedReturn) - Math.abs(a.expectedReturn));
}

// ── Top 3 signal cards ──────────────────────────────────────────────
export function getTopSignals(phase, intensity, risk, horizon) {
  const sectors = getSectorData(phase, intensity, risk, horizon);
  // Top 2 bullish + top 1 bearish, or whatever has highest conviction
  const bullish = sectors.filter(s => s.signal === 'bullish').slice(0, 2);
  const bearish = sectors.filter(s => s.signal === 'bearish').slice(0, 1);
  const neutral = sectors.filter(s => s.signal === 'neutral').slice(0, 1);

  let signals = [...bullish, ...bearish];
  if (signals.length < 3) signals = [...signals, ...neutral];
  if (signals.length < 3) signals = sectors.slice(0, 3);

  return signals.slice(0, 3).map((s, i) => ({
    ...s,
    rank: i + 1,
    action: s.signal === 'bullish' ? 'LONG' : s.signal === 'bearish' ? 'SHORT' : 'WATCH',
  }));
}

// ── Strategies by risk/horizon ──────────────────────────────────────
export function getStrategies(phase, intensity, risk, horizon) {
  const sectors = getSectorData(phase, intensity, risk, horizon);
  const top = sectors.slice(0, 4);

  const strategyMap = {
    conservative: {
      name: 'Defensive Weather Hedge',
      description: 'Sector ETF rotation with protective puts and treasury allocation',
      allocation: [
        { asset: top[0]?.ticker || 'XLU', pct: 25, type: 'equity' },
        { asset: top[1]?.ticker || 'XLP', pct: 20, type: 'equity' },
        { asset: 'TLT', pct: 30, type: 'bond' },
        { asset: 'GLD', pct: 15, type: 'commodity' },
        { asset: 'Cash', pct: 10, type: 'cash' },
      ],
      expectedReturn: top.reduce((sum, s) => sum + s.expectedReturn * 0.15, 0) + 2.1,
      maxDrawdown: -4.2,
    },
    moderate: {
      name: 'Balanced Climate Alpha',
      description: 'Core sector bets with tail-risk hedging via commodity futures',
      allocation: [
        { asset: top[0]?.ticker || 'XLE', pct: 30, type: 'equity' },
        { asset: top[1]?.ticker || 'DBA', pct: 25, type: 'equity' },
        { asset: top[2]?.ticker || 'XLB', pct: 15, type: 'equity' },
        { asset: 'DBC', pct: 20, type: 'commodity' },
        { asset: 'Cash', pct: 10, type: 'cash' },
      ],
      expectedReturn: top.reduce((sum, s) => sum + s.expectedReturn * 0.2, 0) + 1.5,
      maxDrawdown: -8.5,
    },
    aggressive: {
      name: 'Weather Alpha Momentum',
      description: 'Concentrated sector bets with leveraged ETFs and commodity futures',
      allocation: [
        { asset: top[0]?.ticker || 'XLE', pct: 35, type: 'equity' },
        { asset: top[1]?.ticker || 'DBA', pct: 25, type: 'equity' },
        { asset: top[2]?.ticker || 'XLB', pct: 20, type: 'equity' },
        { asset: top[3]?.ticker || 'XLU', pct: 15, type: 'equity' },
        { asset: 'Cash', pct: 5, type: 'cash' },
      ],
      expectedReturn: top.reduce((sum, s) => sum + s.expectedReturn * 0.25, 0) + 0.8,
      maxDrawdown: -16.3,
    },
  };

  const strategy = strategyMap[risk] || strategyMap.moderate;
  return {
    ...strategy,
    expectedReturn: Math.round(strategy.expectedReturn * 100) / 100,
  };
}

// ── Historical El Niño vs S&P 500 sectors ───────────────────────────
// Simulated but realistic data based on actual historical patterns
export const HISTORICAL_DATA = [
  { year: '1997–98', phase: 'El Niño (Strong)',  Energy: 12.3, Agriculture: 18.1, Utilities: 6.2, Materials: -5.4, Technology: 8.1, Healthcare: 4.5, sp500: 31.0 },
  { year: '1998–00', phase: 'La Niña (Moderate)', Energy: 15.2, Agriculture: -3.8, Utilities: 9.1, Materials: 7.3, Technology: 5.2, Healthcare: 3.1, sp500: 19.5 },
  { year: '2002–03', phase: 'El Niño (Moderate)', Energy: 6.8,  Agriculture: 9.4,  Utilities: 4.1, Materials: -2.1, Technology: 3.5, Healthcare: 2.8, sp500: -1.2 },
  { year: '2007–08', phase: 'La Niña (Strong)',   Energy: 18.4, Agriculture: -6.2, Utilities: 11.3, Materials: 8.9, Technology: 2.1, Healthcare: 4.2, sp500: -38.5 },
  { year: '2009–10', phase: 'El Niño (Strong)',   Energy: 9.5,  Agriculture: 15.7, Utilities: 5.8, Materials: -4.2, Technology: 6.3, Healthcare: 5.1, sp500: 23.5 },
  { year: '2010–12', phase: 'La Niña (Strong)',   Energy: 14.8, Agriculture: -5.1, Utilities: 8.7, Materials: 6.8, Technology: 3.9, Healthcare: 2.5, sp500: 12.8 },
  { year: '2014–16', phase: 'El Niño (Extreme)',  Energy: 11.2, Agriculture: 21.3, Utilities: 7.4, Materials: -7.8, Technology: 9.2, Healthcare: 6.3, sp500: 9.5 },
  { year: '2017–18', phase: 'La Niña (Weak)',     Energy: 8.3,  Agriculture: -1.5, Utilities: 5.2, Materials: 3.4, Technology: 4.8, Healthcare: 3.7, sp500: 19.4 },
  { year: '2018–19', phase: 'El Niño (Weak)',     Energy: 3.1,  Agriculture: 5.6,  Utilities: 2.8, Materials: -0.9, Technology: 2.4, Healthcare: 1.9, sp500: 28.9 },
  { year: '2020–21', phase: 'La Niña (Moderate)', Energy: 13.1, Agriculture: -4.5, Utilities: 7.9, Materials: 5.6, Technology: 3.2, Healthcare: 2.8, sp500: 26.9 },
  { year: '2023–24', phase: 'El Niño (Strong)',   Energy: 10.4, Agriculture: 16.8, Utilities: 6.5, Materials: -5.9, Technology: 7.8, Healthcare: 5.4, sp500: 24.2 },
  { year: '2024–25', phase: 'La Niña (Weak)',     Energy: 7.6,  Agriculture: -2.1, Utilities: 4.9, Materials: 2.8, Technology: 4.1, Healthcare: 3.3, sp500: 14.1 },
];

// ── ONI (Oceanic Niño Index) time series for the header chart ───────
export function generateONI() {
  const months = [];
  const startYear = 2020;
  const phases = [
    { start: 0,  end: 8,  trend: 'la_nina',  peak: -1.2 },
    { start: 8,  end: 14, trend: 'neutral',   peak: 0.1 },
    { start: 14, end: 24, trend: 'la_nina',   peak: -1.5 },
    { start: 24, end: 32, trend: 'neutral',   peak: 0.2 },
    { start: 32, end: 48, trend: 'el_nino',   peak: 2.1 },
    { start: 48, end: 56, trend: 'la_nina',   peak: -0.8 },
    { start: 56, end: 66, trend: 'neutral',   peak: 0.15 },
  ];

  for (let m = 0; m < 66; m++) {
    const yr = startYear + Math.floor(m / 12);
    const mo = (m % 12) + 1;
    const label = `${yr}-${String(mo).padStart(2, '0')}`;

    let oni = 0;
    for (const p of phases) {
      if (m >= p.start && m < p.end) {
        const mid = (p.start + p.end) / 2;
        const spread = (p.end - p.start) / 2;
        oni = p.peak * Math.cos(((m - mid) / spread) * (Math.PI / 2));
        oni += (Math.random() - 0.5) * 0.15;
        break;
      }
    }

    months.push({
      date: label,
      oni: Math.round(oni * 100) / 100,
      phase: oni > 0.5 ? 'El Niño' : oni < -0.5 ? 'La Niña' : 'Neutral',
    });
  }
  return months;
}

// ── Current conditions ──────────────────────────────────────────────
export const CURRENT_CONDITIONS = {
  oniValue: 1.8,
  sst: '+1.6°C',
  tradeWinds: 'Weakened',
  soiIndex: -14.2,
  lastUpdated: '2026-05-24',
  forecast: 'El Niño conditions expected to persist through Q3 2026',
};

// ── Regional ENSO impacts ───────────────────────────────────────────
export const REGIONAL_IMPACTS = {
  el_nino: [
    { id: 'pacific',     name: 'Central Pacific',     x: 28, y: 48, impact: 'severe',   desc: 'Warm SST anomaly epicenter; weakened trade winds, coral bleaching' },
    { id: 'se_asia',     name: 'SE Asia / Australia',  x: 72, y: 55, impact: 'severe',   desc: 'Severe drought; wildfire risk; crop failure in rice & palm oil' },
    { id: 'south_am',    name: 'South America (West)', x: 22, y: 62, impact: 'high',     desc: 'Flooding in Peru/Ecuador; anchovy fishery collapse' },
    { id: 'us_south',    name: 'US Gulf / Southeast',  x: 18, y: 36, impact: 'moderate', desc: 'Wetter & cooler winter; reduced hurricane activity' },
    { id: 'us_north',    name: 'US Pacific Northwest', x: 14, y: 28, impact: 'moderate', desc: 'Warmer & drier winter; reduced snowpack' },
    { id: 'east_africa', name: 'East Africa',          x: 55, y: 52, impact: 'high',     desc: 'Increased rainfall & flooding; livestock disease spread' },
    { id: 'india',       name: 'India',                x: 65, y: 40, impact: 'high',     desc: 'Weakened monsoon; reduced agricultural output' },
    { id: 'japan',       name: 'Japan / Korea',        x: 80, y: 32, impact: 'low',      desc: 'Warmer winter; mild positive for energy demand' },
  ],
  la_nina: [
    { id: 'pacific',     name: 'Central Pacific',     x: 28, y: 48, impact: 'severe',   desc: 'Cool SST anomaly; strengthened Walker circulation' },
    { id: 'se_asia',     name: 'SE Asia / Australia',  x: 72, y: 55, impact: 'high',     desc: 'Increased rainfall; flooding in eastern Australia' },
    { id: 'south_am',    name: 'South America (West)', x: 22, y: 62, impact: 'moderate', desc: 'Drier conditions along western coast' },
    { id: 'us_south',    name: 'US Gulf / Southeast',  x: 18, y: 36, impact: 'severe',   desc: 'Increased Atlantic hurricane activity; warmer & drier' },
    { id: 'us_north',    name: 'US Pacific Northwest', x: 14, y: 28, impact: 'high',     desc: 'Colder & wetter winter; heavy snowpack' },
    { id: 'east_africa', name: 'East Africa',          x: 55, y: 52, impact: 'moderate', desc: 'Drier conditions; drought risk in Horn of Africa' },
    { id: 'india',       name: 'India',                x: 65, y: 40, impact: 'high',     desc: 'Stronger monsoon; above-average rainfall & flooding' },
    { id: 'japan',       name: 'Japan / Korea',        x: 80, y: 32, impact: 'moderate', desc: 'Colder winter; energy demand spike for heating' },
  ],
  neutral: [
    { id: 'pacific',     name: 'Central Pacific',     x: 28, y: 48, impact: 'low',      desc: 'Normal SST patterns; baseline conditions' },
    { id: 'se_asia',     name: 'SE Asia / Australia',  x: 72, y: 55, impact: 'low',      desc: 'Normal monsoon patterns' },
    { id: 'south_am',    name: 'South America (West)', x: 22, y: 62, impact: 'low',      desc: 'Typical seasonal variability' },
    { id: 'us_south',    name: 'US Gulf / Southeast',  x: 18, y: 36, impact: 'low',      desc: 'Average hurricane season probability' },
    { id: 'us_north',    name: 'US Pacific Northwest', x: 14, y: 28, impact: 'low',      desc: 'Normal precipitation and temperature' },
    { id: 'east_africa', name: 'East Africa',          x: 55, y: 52, impact: 'low',      desc: 'Normal rainfall patterns' },
    { id: 'india',       name: 'India',                x: 65, y: 40, impact: 'low',      desc: 'Normal monsoon expected' },
    { id: 'japan',       name: 'Japan / Korea',        x: 80, y: 32, impact: 'low',      desc: 'Typical seasonal weather' },
  ],
};

// ── Sector correlation matrix ───────────────────────────────────────
// Simulated but realistic correlations during ENSO events
export function getCorrelationMatrix(phase) {
  const sectorKeys = Object.keys(SECTOR_ENSO_MAP[phase] || SECTOR_ENSO_MAP.neutral);

  // Deterministic seed based on sector pair & phase
  const seed = (a, b) => {
    const s = `${phase}${a}${b}`;
    let h = 0;
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return (((h % 1000) + 1000) % 1000) / 1000; // 0..1
  };

  const matrix = sectorKeys.map((rowSector, ri) =>
    sectorKeys.map((colSector, ci) => {
      if (ri === ci) return 1;
      // Symmetric
      const i = Math.min(ri, ci), j = Math.max(ri, ci);
      const raw = seed(sectorKeys[i], sectorKeys[j]);
      // Map to [-0.6, 0.9] — most pairs modestly correlated
      return Math.round((raw * 1.5 - 0.6) * 100) / 100;
    })
  );

  return { sectors: sectorKeys, matrix };
}

// ── Risk metrics calculator ─────────────────────────────────────────
export function getRiskMetrics(phase, intensity, risk, horizon) {
  const sectors = getSectorData(phase, intensity, risk, horizon);
  const strategy = getStrategies(phase, intensity, risk, horizon);
  const intMult = (INTENSITIES.find(i => i.id === intensity) || INTENSITIES[1]).multiplier;
  const horizonObj = HORIZONS.find(h => h.id === horizon) || HORIZONS[2];

  const avgReturn = sectors.reduce((s, sec) => s + sec.expectedReturn, 0) / sectors.length;
  const avgVol = sectors.reduce((s, sec) => s + sec.volatility, 0) / sectors.length;

  // Portfolio beta relative to S&P 500 — ENSO amplifies
  const beta = risk === 'conservative' ? 0.65 : risk === 'aggressive' ? 1.35 : 1.0;
  const adjBeta = Math.round((beta + intMult * 0.15) * 100) / 100;

  // Value at Risk (95% confidence) — simplified parametric
  const var95 = Math.round((-1.645 * avgVol * Math.sqrt(horizonObj.months / 12)) * 100) / 100;
  const var99 = Math.round((-2.326 * avgVol * Math.sqrt(horizonObj.months / 12)) * 100) / 100;

  // Conditional VaR (Expected Shortfall)
  const cvar = Math.round((var95 * 1.4) * 100) / 100;

  // Sortino ratio — only downside vol
  const downsideSectors = sectors.filter(s => s.expectedReturn < 0);
  const downsideVol = downsideSectors.length > 0
    ? Math.sqrt(downsideSectors.reduce((s, sec) => s + sec.volatility ** 2, 0) / downsideSectors.length)
    : avgVol * 0.6;
  const sortino = Math.round((avgReturn / downsideVol) * 100) / 100;

  // Max favorable scenario
  const maxUpside = Math.max(...sectors.map(s => s.expectedReturn));

  // Tracking error vs neutral
  const trackingError = Math.round((intMult * 3.2 + (risk === 'aggressive' ? 2.5 : risk === 'conservative' ? 0.8 : 1.5)) * 100) / 100;

  // Information ratio
  const infoRatio = Math.round((avgReturn / trackingError) * 100) / 100;

  return {
    portfolioBeta: adjBeta,
    var95,
    var99,
    cvar,
    sortino,
    maxUpside: Math.round(maxUpside * 100) / 100,
    maxDrawdown: strategy.maxDrawdown,
    trackingError,
    infoRatio,
    avgReturn: Math.round(avgReturn * 100) / 100,
    avgVol: Math.round(avgVol * 100) / 100,
  };
}

