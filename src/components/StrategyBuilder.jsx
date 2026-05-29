import { useMemo } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from 'recharts';
import { getStrategies } from '../data/weatherData';

const TYPE_COLORS = {
  equity: '#3b82f6',
  bond: '#22c55e',
  commodity: '#f59e0b',
  cash: '#94a3b8',
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="custom-tooltip">
      <p className="font-semibold text-white">{d.asset}</p>
      <p className="text-slate-400">{d.pct}% — <span className="capitalize">{d.type}</span></p>
    </div>
  );
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, payload }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (payload.pct < 10) return null;
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>
      {payload.asset}
    </text>
  );
};

export default function StrategyBuilder({ phase, intensity, risk, horizon }) {
  const strategy = useMemo(
    () => getStrategies(phase, intensity, risk, horizon),
    [phase, intensity, risk, horizon]
  );

  return (
    <div className="card-glass p-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1.5 h-5 rounded-full bg-purple-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Strategy Builder
        </h2>
      </div>
      <p className="text-xs text-slate-500 mb-5 ml-4">{strategy.description}</p>

      {/* Strategy name */}
      <div className="text-center mb-4">
        <h3 className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
          {strategy.name}
        </h3>
      </div>

      {/* Pie chart */}
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={strategy.allocation}
              dataKey="pct"
              nameKey="asset"
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={80}
              paddingAngle={2}
              animationDuration={1200}
              animationEasing="ease-out"
              label={renderCustomLabel}
              labelLine={false}
            >
              {strategy.allocation.map((entry, i) => (
                <Cell key={i} fill={TYPE_COLORS[entry.type] || '#6b7280'} stroke="none" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Allocation table */}
      <div className="space-y-1.5 mt-4">
        {strategy.allocation.map((a, i) => (
          <div key={i} className="flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: TYPE_COLORS[a.type] }} />
              <span className="text-slate-300 font-semibold">{a.asset}</span>
              <span className="text-slate-600 capitalize text-[10px]">{a.type}</span>
            </div>
            <span className="text-slate-400">{a.pct}%</span>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mt-5">
        <div className="p-3 rounded-lg bg-black/30 border border-slate-800 text-center">
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Expected Return</p>
          <p className={`text-xl font-bold font-mono ${strategy.expectedReturn > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {strategy.expectedReturn > 0 ? '+' : ''}{strategy.expectedReturn}%
          </p>
        </div>
        <div className="p-3 rounded-lg bg-black/30 border border-slate-800 text-center">
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">Max Drawdown</p>
          <p className="text-xl font-bold font-mono text-red-400">
            {strategy.maxDrawdown}%
          </p>
        </div>
      </div>
    </div>
  );
}
