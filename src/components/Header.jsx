import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { generateONI, CURRENT_CONDITIONS } from '../data/weatherData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  const phaseLabel = val > 0.5 ? 'El Niño' : val < -0.5 ? 'La Niña' : 'Neutral';
  const phaseColor = val > 0.5 ? '#ef4444' : val < -0.5 ? '#3b82f6' : '#94a3b8';
  return (
    <div className="custom-tooltip">
      <p className="font-semibold" style={{ color: phaseColor }}>{phaseLabel}</p>
      <p className="text-slate-400">ONI: <span className="text-white font-bold">{val.toFixed(2)}°C</span></p>
      <p className="text-slate-500 text-[10px]">{label}</p>
    </div>
  );
};

export default function Header({ phase, onPhaseClick }) {
  const oniData = useMemo(() => generateONI(), []);

  return (
    <header className="card-glass p-5 mb-5 animate-fade-in-up">
      {/* Top row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center text-lg">
            🌊
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight font-sans">
              Weather Alpha Terminal
            </h1>
            <p className="text-xs text-slate-500 font-mono tracking-wider uppercase">
              ENSO-Driven Market Intelligence
            </p>
          </div>
        </div>

        {/* Live stats */}
        <div className="flex items-center gap-5 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-blink" />
            <span className="text-slate-500">LIVE</span>
          </div>
          <div>
            <span className="text-slate-500">ONI </span>
            <span className={`font-bold ${CURRENT_CONDITIONS.oniValue > 0.5 ? 'text-red-400' : CURRENT_CONDITIONS.oniValue < -0.5 ? 'text-blue-400' : 'text-slate-300'}`}>
              {CURRENT_CONDITIONS.oniValue > 0 ? '+' : ''}{CURRENT_CONDITIONS.oniValue}°C
            </span>
          </div>
          <div>
            <span className="text-slate-500">SST </span>
            <span className="text-amber-400 font-bold">{CURRENT_CONDITIONS.sst}</span>
          </div>
          <div>
            <span className="text-slate-500">SOI </span>
            <span className="text-red-400 font-bold">{CURRENT_CONDITIONS.soiIndex}</span>
          </div>
          <div className="hidden md:block text-slate-600">
            Updated {CURRENT_CONDITIONS.lastUpdated}
          </div>
        </div>
      </div>

      {/* ONI strip chart */}
      <div className="h-24 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={oniData} margin={{ top: 4, right: 8, bottom: 0, left: 8 }}>
            <defs>
              <linearGradient id="oniGradPos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="oniGradNeg" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 9, fill: '#475569' }}
              axisLine={false}
              tickLine={false}
              interval={11}
            />
            <YAxis
              domain={[-2.5, 2.5]}
              tick={{ fontSize: 9, fill: '#475569' }}
              axisLine={false}
              tickLine={false}
              width={28}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={0.5}  stroke="#ef444480" strokeDasharray="3 3" />
            <ReferenceLine y={-0.5} stroke="#3b82f680" strokeDasharray="3 3" />
            <ReferenceLine y={0}    stroke="#334155"   strokeDasharray="2 2" />
            <Area
              type="monotone"
              dataKey="oni"
              stroke="#06b6d4"
              strokeWidth={1.5}
              fill="url(#oniGradPos)"
              dot={false}
              activeDot={{ r: 3, stroke: '#06b6d4', strokeWidth: 2, fill: '#0a0e17' }}
              animationDuration={2000}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Forecast strip */}
      <div className="mt-2 flex items-center gap-2 text-xs font-mono">
        <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
          FORECAST
        </span>
        <span className="text-slate-400">{CURRENT_CONDITIONS.forecast}</span>
      </div>
    </header>
  );
}
