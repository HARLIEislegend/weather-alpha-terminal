import { useMemo } from 'react';
import { getTopSignals } from '../data/weatherData';

const SIGNAL_STYLES = {
  bullish: {
    badge: 'signal-bullish',
    glow: '0 0 20px rgba(34, 197, 94, 0.15)',
    arrow: '↑',
    action: 'LONG',
    borderAccent: 'border-l-green-500',
  },
  bearish: {
    badge: 'signal-bearish',
    glow: '0 0 20px rgba(239, 68, 68, 0.15)',
    arrow: '↓',
    action: 'SHORT',
    borderAccent: 'border-l-red-500',
  },
  neutral: {
    badge: 'signal-neutral',
    glow: '0 0 20px rgba(245, 158, 11, 0.15)',
    arrow: '→',
    action: 'WATCH',
    borderAccent: 'border-l-amber-500',
  },
};

function ConvictionBar({ value, signal }) {
  const color = signal === 'bullish' ? '#22c55e' : signal === 'bearish' ? '#ef4444' : '#f59e0b';
  return (
    <div className="mt-2">
      <div className="flex justify-between text-[10px] font-mono mb-1">
        <span className="text-slate-500">CONVICTION</span>
        <span style={{ color }}>{value}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${value}%`,
            background: `linear-gradient(90deg, ${color}40, ${color})`,
          }}
        />
      </div>
    </div>
  );
}

export default function SignalCards({ phase, intensity, risk, horizon }) {
  const signals = useMemo(
    () => getTopSignals(phase, intensity, risk, horizon),
    [phase, intensity, risk, horizon]
  );

  return (
    <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-5 rounded-full bg-amber-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Top Signal Cards
        </h2>
        <span className="ml-auto text-[10px] font-mono text-slate-600 animate-blink">
          ● LIVE
        </span>
      </div>

      <div className="grid gap-3">
        {signals.map((sig, idx) => {
          const style = SIGNAL_STYLES[sig.signal];
          return (
            <div
              key={`${sig.ticker}-${idx}`}
              className={`card-glass p-4 border-l-[3px] ${style.borderAccent} animate-fade-in-up`}
              style={{
                animationDelay: `${0.15 + idx * 0.08}s`,
                boxShadow: style.glow,
              }}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold font-mono">{sig.ticker}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${style.badge}`}>
                    {style.arrow} {style.action}
                  </span>
                </div>
                <div className="text-right">
                  <span className={`text-lg font-bold font-mono ${sig.expectedReturn > 0 ? 'text-green-400' : sig.expectedReturn < 0 ? 'text-red-400' : 'text-amber-400'}`}>
                    {sig.expectedReturn > 0 ? '+' : ''}{sig.expectedReturn}%
                  </span>
                  <p className="text-[10px] text-slate-500 font-mono">Expected Return</p>
                </div>
              </div>

              {/* Sector / rationale */}
              <p className="text-xs text-slate-500 font-mono mb-1">{sig.sector}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{sig.rationale}</p>

              {/* Stats row */}
              <div className="flex gap-4 mt-3 text-[10px] font-mono">
                <div>
                  <span className="text-slate-600">VOL </span>
                  <span className="text-slate-300">{sig.volatility}%</span>
                </div>
                <div>
                  <span className="text-slate-600">SHARPE </span>
                  <span className="text-slate-300">{sig.sharpe}</span>
                </div>
              </div>

              <ConvictionBar value={sig.conviction} signal={sig.signal} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
