import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts';
import { getSectorData } from '../data/weatherData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="custom-tooltip">
      <p className="font-semibold text-white mb-1">{d.sector} ({d.ticker})</p>
      <p>
        <span className="text-slate-500">Return: </span>
        <span className={d.expectedReturn > 0 ? 'text-green-400' : 'text-red-400'}>
          {d.expectedReturn > 0 ? '+' : ''}{d.expectedReturn}%
        </span>
      </p>
      <p>
        <span className="text-slate-500">Volatility: </span>
        <span className="text-slate-300">{d.volatility}%</span>
      </p>
      <p>
        <span className="text-slate-500">Sharpe: </span>
        <span className="text-cyan-400">{d.sharpe}</span>
      </p>
      <p className="text-slate-500 text-[10px] mt-1 max-w-52 leading-relaxed">{d.rationale}</p>
    </div>
  );
};

export default function SectorHeatmap({ phase, intensity, risk, horizon }) {
  const sectors = useMemo(
    () => getSectorData(phase, intensity, risk, horizon),
    [phase, intensity, risk, horizon]
  );

  return (
    <div className="card-glass p-5 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-5 rounded-full bg-green-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Sector Expected Returns
        </h2>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sectors}
            layout="vertical"
            margin={{ top: 0, right: 20, bottom: 0, left: 5 }}
          >
            <XAxis
              type="number"
              tick={{ fontSize: 10, fill: '#475569' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => `${v}%`}
            />
            <YAxis
              type="category"
              dataKey="ticker"
              tick={{ fontSize: 11, fill: '#94a3b8', fontFamily: "'JetBrains Mono', monospace" }}
              axisLine={false}
              tickLine={false}
              width={45}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <ReferenceLine x={0} stroke="#334155" />
            <Bar
              dataKey="expectedReturn"
              radius={[0, 4, 4, 0]}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              {sectors.map((entry, i) => (
                <Cell
                  key={i}
                  fill={
                    entry.expectedReturn > 3 ? '#22c55e' :
                    entry.expectedReturn > 0 ? '#22c55e80' :
                    entry.expectedReturn > -1 ? '#f59e0b80' :
                    '#ef4444'
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 mt-3 text-[10px] font-mono">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-green-500" />
          <span className="text-slate-500">Bullish (&gt;3%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-green-500/50" />
          <span className="text-slate-500">Mild Bull (0–3%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-amber-500/50" />
          <span className="text-slate-500">Neutral (-1–0%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm bg-red-500" />
          <span className="text-slate-500">Bearish (&lt;-1%)</span>
        </div>
      </div>
    </div>
  );
}
