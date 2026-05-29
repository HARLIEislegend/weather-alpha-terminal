import { useMemo } from 'react';
import { getRiskMetrics } from '../data/weatherData';

const METRIC_CONFIG = [
  { key: 'var95',         label: 'VaR (95%)',          suffix: '%', negative: true,  icon: '⚠️',  desc: 'Value at Risk — max expected loss at 95% confidence' },
  { key: 'var99',         label: 'VaR (99%)',          suffix: '%', negative: true,  icon: '🛑',  desc: 'Value at Risk — max expected loss at 99% confidence' },
  { key: 'cvar',          label: 'CVaR / ES',          suffix: '%', negative: true,  icon: '📉',  desc: 'Conditional VaR (Expected Shortfall) — avg loss beyond VaR' },
  { key: 'portfolioBeta', label: 'Portfolio β',        suffix: '',  negative: false, icon: '📊',  desc: 'Systematic risk relative to S&P 500' },
  { key: 'sortino',       label: 'Sortino Ratio',      suffix: '',  negative: false, icon: '📈',  desc: 'Risk-adjusted return using only downside volatility' },
  { key: 'infoRatio',     label: 'Info Ratio',         suffix: '',  negative: false, icon: '🎯',  desc: 'Active return per unit of tracking error' },
  { key: 'trackingError', label: 'Tracking Error',     suffix: '%', negative: false, icon: '📐',  desc: 'Std deviation of portfolio return vs benchmark' },
  { key: 'maxUpside',     label: 'Max Sector Upside',  suffix: '%', negative: false, icon: '🚀',  desc: 'Best expected sector return in current config' },
];

function MetricCard({ config, value, index }) {
  const isGood = config.negative
    ? value > -5     // VaR — closer to 0 is safer
    : value > 0.5;   // ratios — higher is better

  const colorClass = config.negative
    ? (value > -3 ? 'text-green-400' : value > -8 ? 'text-amber-400' : 'text-red-400')
    : (value > 1 ? 'text-green-400' : value > 0 ? 'text-cyan-400' : 'text-red-400');

  const barWidth = config.negative
    ? Math.min(100, Math.abs(value) * 5)
    : Math.min(100, Math.abs(value) * 20);

  const barColor = config.negative
    ? (value > -3 ? '#22c55e' : value > -8 ? '#f59e0b' : '#ef4444')
    : (value > 1 ? '#22c55e' : value > 0 ? '#06b6d4' : '#ef4444');

  return (
    <div
      className="card-glass p-3.5 animate-fade-in-up group"
      style={{ animationDelay: `${0.35 + index * 0.04}s` }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm">{config.icon}</span>
          <div>
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
              {config.label}
            </p>
          </div>
        </div>
        <span className={`text-lg font-bold font-mono ${colorClass}`}>
          {value > 0 && !config.negative ? '+' : ''}{value}{config.suffix}
        </span>
      </div>

      {/* Mini bar */}
      <div className="h-1 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${barWidth}%`,
            background: `linear-gradient(90deg, ${barColor}50, ${barColor})`,
          }}
        />
      </div>

      {/* Description on hover */}
      <p className="text-[10px] text-slate-600 mt-1.5 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {config.desc}
      </p>
    </div>
  );
}

export default function RiskMetrics({ phase, intensity, risk, horizon }) {
  const metrics = useMemo(
    () => getRiskMetrics(phase, intensity, risk, horizon),
    [phase, intensity, risk, horizon]
  );

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-5 rounded-full bg-rose-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Risk Analytics
        </h2>
        <span className="ml-auto text-[10px] font-mono text-slate-600">
          {risk.toUpperCase()} PROFILE
        </span>
      </div>

      {/* Summary strip */}
      <div className="card-glass p-3 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4 text-xs font-mono">
          <div>
            <span className="text-slate-600">AVG RET </span>
            <span className={`font-bold ${metrics.avgReturn > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {metrics.avgReturn > 0 ? '+' : ''}{metrics.avgReturn}%
            </span>
          </div>
          <div>
            <span className="text-slate-600">AVG VOL </span>
            <span className="text-amber-400 font-bold">{metrics.avgVol}%</span>
          </div>
          <div>
            <span className="text-slate-600">MAX DD </span>
            <span className="text-red-400 font-bold">{metrics.maxDrawdown}%</span>
          </div>
        </div>
        <div className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
          metrics.sortino > 1 ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
          metrics.sortino > 0 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
          'bg-red-500/10 text-red-400 border border-red-500/20'
        }`}>
          {metrics.sortino > 1 ? 'FAVORABLE' : metrics.sortino > 0 ? 'NEUTRAL' : 'ELEVATED RISK'}
        </div>
      </div>

      {/* Metric cards grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {METRIC_CONFIG.map((config, i) => (
          <MetricCard
            key={config.key}
            config={config}
            value={metrics[config.key]}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
