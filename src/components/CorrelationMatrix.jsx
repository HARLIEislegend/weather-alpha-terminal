import { useMemo, useState } from 'react';
import { getCorrelationMatrix } from '../data/weatherData';

const IMPACT_COLOR = (val) => {
  if (val >= 0.8)  return { bg: '#22c55e',   opacity: 0.7  };
  if (val >= 0.5)  return { bg: '#22c55e',   opacity: 0.45 };
  if (val >= 0.2)  return { bg: '#22c55e',   opacity: 0.25 };
  if (val >= -0.2) return { bg: '#94a3b8',   opacity: 0.12 };
  if (val >= -0.5) return { bg: '#ef4444',   opacity: 0.25 };
  return                  { bg: '#ef4444',   opacity: 0.5  };
};

const SHORT_LABELS = {
  Energy: 'ENR', Agriculture: 'AGR', Utilities: 'UTL', Materials: 'MAT',
  'Cons. Staples': 'CST', Technology: 'TEC', Financials: 'FIN',
  Healthcare: 'HLT', Industrials: 'IND', 'Real Estate': 'REL',
  'Comm. Services': 'COM',
};

export default function CorrelationMatrix({ phase }) {
  const { sectors, matrix } = useMemo(() => getCorrelationMatrix(phase), [phase]);
  const [hover, setHover] = useState(null);

  return (
    <div className="card-glass p-5 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1.5 h-5 rounded-full bg-orange-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Sector Correlation Matrix
        </h2>
      </div>
      <p className="text-xs text-slate-500 mb-4 ml-4">
        Cross-sector return correlations during {phase === 'el_nino' ? 'El Niño' : phase === 'la_nina' ? 'La Niña' : 'Neutral'} events
      </p>

      {/* Tooltip */}
      {hover && (
        <div className="mb-3 p-2.5 rounded-lg bg-black/40 border border-slate-700 text-xs font-mono animate-fade-in">
          <span className="text-slate-400">{sectors[hover.r]}</span>
          <span className="text-slate-600"> × </span>
          <span className="text-slate-400">{sectors[hover.c]}</span>
          <span className="text-slate-600"> = </span>
          <span className={`font-bold ${matrix[hover.r][hover.c] > 0 ? 'text-green-400' : matrix[hover.r][hover.c] < 0 ? 'text-red-400' : 'text-slate-400'}`}>
            {matrix[hover.r][hover.c].toFixed(2)}
          </span>
        </div>
      )}

      {/* Matrix grid */}
      <div className="overflow-x-auto">
        <div
          className="inline-grid gap-[2px]"
          style={{
            gridTemplateColumns: `40px repeat(${sectors.length}, 1fr)`,
            minWidth: `${40 + sectors.length * 36}px`,
          }}
        >
          {/* Header row */}
          <div />
          {sectors.map((s, i) => (
            <div
              key={`h-${i}`}
              className="text-[9px] font-mono text-slate-500 text-center py-1 font-semibold"
              title={s}
            >
              {SHORT_LABELS[s] || s.slice(0, 3).toUpperCase()}
            </div>
          ))}

          {/* Data rows */}
          {matrix.map((row, ri) => (
            <>
              <div
                key={`label-${ri}`}
                className="text-[9px] font-mono text-slate-500 flex items-center font-semibold pr-1"
                title={sectors[ri]}
              >
                {SHORT_LABELS[sectors[ri]] || sectors[ri].slice(0, 3).toUpperCase()}
              </div>
              {row.map((val, ci) => {
                const { bg, opacity } = IMPACT_COLOR(val);
                const isDiag = ri === ci;
                return (
                  <div
                    key={`${ri}-${ci}`}
                    className="corr-cell aspect-square rounded-[3px] flex items-center justify-center cursor-crosshair transition-all duration-200"
                    style={{
                      background: isDiag
                        ? 'rgba(6, 182, 212, 0.15)'
                        : `${bg}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`,
                      border: hover && hover.r === ri && hover.c === ci
                        ? '1px solid rgba(255,255,255,0.4)'
                        : '1px solid transparent',
                    }}
                    onMouseEnter={() => setHover({ r: ri, c: ci })}
                    onMouseLeave={() => setHover(null)}
                  >
                    <span className={`text-[8px] font-mono font-bold ${
                      isDiag ? 'text-cyan-400' :
                      val > 0.3 ? 'text-green-300' :
                      val < -0.3 ? 'text-red-300' :
                      'text-slate-500'
                    }`}>
                      {isDiag ? '1' : val.toFixed(1)}
                    </span>
                  </div>
                );
              })}
            </>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-4 text-[10px] font-mono">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm" style={{ background: 'rgba(239, 68, 68, 0.5)' }} />
          <span className="text-slate-500">Strong Neg</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm" style={{ background: 'rgba(148, 163, 184, 0.12)' }} />
          <span className="text-slate-500">Neutral</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-2 rounded-sm" style={{ background: 'rgba(34, 197, 94, 0.7)' }} />
          <span className="text-slate-500">Strong Pos</span>
        </div>
      </div>
    </div>
  );
}
