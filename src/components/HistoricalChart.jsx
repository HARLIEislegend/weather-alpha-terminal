import { useState, useMemo } from 'react';
import {
  ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, Cell, CartesianGrid,
} from 'recharts';
import { HISTORICAL_DATA } from '../data/weatherData';

const SECTOR_COLORS = {
  Energy: '#ef4444',
  Agriculture: '#22c55e',
  Utilities: '#f59e0b',
  Materials: '#a855f7',
  Technology: '#3b82f6',
  Healthcare: '#06b6d4',
};

const SECTORS = Object.keys(SECTOR_COLORS);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const row = HISTORICAL_DATA.find(d => d.year === label);
  return (
    <div className="custom-tooltip min-w-48">
      <p className="font-semibold text-white mb-1">{label}</p>
      <p className="text-[10px] text-slate-500 mb-2">{row?.phase}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-3 text-[11px]">
          <span style={{ color: p.color }}>{p.name}</span>
          <span className="font-mono" style={{ color: p.value > 0 ? '#22c55e' : '#ef4444' }}>
            {p.value > 0 ? '+' : ''}{p.value}%
          </span>
        </div>
      ))}
    </div>
  );
};

export default function HistoricalChart() {
  const [activeSectors, setActiveSectors] = useState(new Set(['Energy', 'Agriculture', 'Utilities']));

  const toggleSector = (sector) => {
    setActiveSectors(prev => {
      const next = new Set(prev);
      if (next.has(sector)) {
        if (next.size > 1) next.delete(sector);
      } else {
        next.add(sector);
      }
      return next;
    });
  };

  return (
    <div className="card-glass p-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1.5 h-5 rounded-full bg-red-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Historical ENSO vs S&P 500 Sectors
        </h2>
      </div>
      <p className="text-xs text-slate-500 mb-4 ml-4">
        Sector alpha during past El Niño & La Niña events — click sectors to toggle
      </p>

      {/* Sector toggles */}
      <div className="flex flex-wrap gap-2 mb-4">
        {SECTORS.map(s => (
          <button
            key={s}
            onClick={() => toggleSector(s)}
            className="text-[10px] font-mono px-2.5 py-1 rounded-md border transition-all duration-200"
            style={{
              background: activeSectors.has(s) ? `${SECTOR_COLORS[s]}18` : 'transparent',
              borderColor: activeSectors.has(s) ? `${SECTOR_COLORS[s]}60` : '#1e293b',
              color: activeSectors.has(s) ? SECTOR_COLORS[s] : '#475569',
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={HISTORICAL_DATA} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b40" />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 9, fill: '#475569' }}
              axisLine={false}
              tickLine={false}
              angle={-35}
              textAnchor="end"
              height={50}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#475569' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `${v}%`}
              width={42}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* S&P 500 baseline as line */}
            <Line
              type="monotone"
              dataKey="sp500"
              stroke="#ffffff30"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              name="S&P 500"
              animationDuration={1500}
            />

            {/* Sector bars */}
            {SECTORS.filter(s => activeSectors.has(s)).map(s => (
              <Bar
                key={s}
                dataKey={s}
                fill={SECTOR_COLORS[s]}
                opacity={0.75}
                radius={[2, 2, 0, 0]}
                name={s}
                animationDuration={1000}
              />
            ))}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* ENSO phase annotations */}
      <div className="flex flex-wrap gap-2 mt-3">
        {HISTORICAL_DATA.map((d, i) => (
          <span
            key={i}
            className="text-[9px] font-mono px-1.5 py-0.5 rounded"
            style={{
              background: d.phase.includes('El Niño') ? '#ef444415' : '#3b82f615',
              color: d.phase.includes('El Niño') ? '#ef4444' : '#3b82f6',
              border: `1px solid ${d.phase.includes('El Niño') ? '#ef444430' : '#3b82f630'}`,
            }}
          >
            {d.year}
          </span>
        ))}
      </div>
    </div>
  );
}
