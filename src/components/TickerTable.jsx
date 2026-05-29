import { useMemo } from 'react';
import { getSectorData } from '../data/weatherData';

const SIGNAL_DOT = {
  bullish: { color: '#22c55e', label: 'BULL' },
  bearish: { color: '#ef4444', label: 'BEAR' },
  neutral: { color: '#f59e0b', label: 'NTRL' },
};

export default function TickerTable({ phase, intensity, risk, horizon }) {
  const sectors = useMemo(
    () => getSectorData(phase, intensity, risk, horizon),
    [phase, intensity, risk, horizon]
  );

  return (
    <div className="card-glass p-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-5 rounded-full bg-blue-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Full Ticker Board
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="text-left py-2 px-2 text-slate-600 font-medium uppercase tracking-wider text-[10px]">Signal</th>
              <th className="text-left py-2 px-2 text-slate-600 font-medium uppercase tracking-wider text-[10px]">Ticker</th>
              <th className="text-left py-2 px-2 text-slate-600 font-medium uppercase tracking-wider text-[10px]">Sector</th>
              <th className="text-right py-2 px-2 text-slate-600 font-medium uppercase tracking-wider text-[10px]">Return</th>
              <th className="text-right py-2 px-2 text-slate-600 font-medium uppercase tracking-wider text-[10px]">Vol</th>
              <th className="text-right py-2 px-2 text-slate-600 font-medium uppercase tracking-wider text-[10px]">Sharpe</th>
              <th className="text-left py-2 px-2 text-slate-600 font-medium uppercase tracking-wider text-[10px] hidden lg:table-cell">Rationale</th>
            </tr>
          </thead>
          <tbody>
            {sectors.map((s, i) => {
              const dot = SIGNAL_DOT[s.signal];
              return (
                <tr
                  key={s.ticker}
                  className="border-b border-slate-800/50 hover:bg-white/[0.02] transition-colors"
                  style={{ animationDelay: `${i * 0.03}s` }}
                >
                  <td className="py-2.5 px-2">
                    <span
                      className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded font-bold"
                      style={{
                        background: `${dot.color}15`,
                        color: dot.color,
                        border: `1px solid ${dot.color}30`,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: dot.color }} />
                      {dot.label}
                    </span>
                  </td>
                  <td className="py-2.5 px-2 font-bold text-slate-200">{s.ticker}</td>
                  <td className="py-2.5 px-2 text-slate-400">{s.sector}</td>
                  <td className={`py-2.5 px-2 text-right font-bold ${s.expectedReturn > 0 ? 'text-green-400' : s.expectedReturn < 0 ? 'text-red-400' : 'text-amber-400'}`}>
                    {s.expectedReturn > 0 ? '+' : ''}{s.expectedReturn}%
                  </td>
                  <td className="py-2.5 px-2 text-right text-slate-400">{s.volatility}%</td>
                  <td className="py-2.5 px-2 text-right text-cyan-400">{s.sharpe}</td>
                  <td className="py-2.5 px-2 text-slate-500 text-[11px] max-w-xs truncate hidden lg:table-cell">{s.rationale}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
