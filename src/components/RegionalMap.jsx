import { useMemo, useState } from 'react';
import { REGIONAL_IMPACTS, PHASES } from '../data/weatherData';

const IMPACT_STYLES = {
  severe:   { color: '#ef4444', glow: 'rgba(239, 68, 68, 0.6)',  ring: 'rgba(239, 68, 68, 0.2)',  label: 'SEVERE',   pulse: true },
  high:     { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.5)', ring: 'rgba(245, 158, 11, 0.15)', label: 'HIGH',     pulse: true },
  moderate: { color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.4)',  ring: 'rgba(6, 182, 212, 0.12)', label: 'MODERATE', pulse: false },
  low:      { color: '#475569', glow: 'rgba(71, 85, 105, 0.3)',  ring: 'rgba(71, 85, 105, 0.08)', label: 'LOW',      pulse: false },
};

export default function RegionalMap({ phase }) {
  const regions = useMemo(() => REGIONAL_IMPACTS[phase] || REGIONAL_IMPACTS.neutral, [phase]);
  const [activeRegion, setActiveRegion] = useState(null);

  const phaseLabel = PHASES.find(p => p.id === phase)?.label || 'Neutral';

  return (
    <div className="card-glass p-5 animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1.5 h-5 rounded-full bg-teal-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Global Impact Map
        </h2>
        <span className={`ml-auto text-[10px] font-mono px-2 py-0.5 rounded ${
          phase === 'el_nino' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
          phase === 'la_nina' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
          'bg-slate-500/10 text-slate-400 border border-slate-500/20'
        }`}>
          {phaseLabel}
        </span>
      </div>
      <p className="text-xs text-slate-500 mb-4 ml-4">
        Regional weather and economic impacts — hover to explore
      </p>

      {/* Map container */}
      <div className="relative w-full aspect-[2/1] rounded-lg overflow-hidden border border-slate-800 bg-[#0c111b]">
        {/* World map SVG — simplified continents */}
        <svg
          viewBox="0 0 100 50"
          className="w-full h-full"
          style={{ filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.05))' }}
        >
          {/* Grid lines */}
          {[10, 20, 30, 40].map(y => (
            <line key={`h-${y}`} x1="0" y1={y} x2="100" y2={y} stroke="#1e293b" strokeWidth="0.15" strokeDasharray="1 1" />
          ))}
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map(x => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="50" stroke="#1e293b" strokeWidth="0.15" strokeDasharray="1 1" />
          ))}

          {/* Equator */}
          <line x1="0" y1="25" x2="100" y2="25" stroke="#334155" strokeWidth="0.2" strokeDasharray="2 2" />
          <text x="1" y="24.5" fill="#334155" fontSize="1.8" fontFamily="monospace">EQ</text>

          {/* Simplified continent shapes */}
          {/* North America */}
          <path d="M8,12 L20,10 L24,14 L22,20 L24,26 L20,32 L16,30 L14,34 L10,30 L8,24 L6,18 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* South America */}
          <path d="M18,34 L24,32 L28,36 L28,42 L26,48 L22,48 L18,44 L16,38 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* Europe */}
          <path d="M42,10 L52,8 L54,12 L50,16 L48,20 L44,18 L42,14 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* Africa */}
          <path d="M44,20 L54,18 L58,24 L58,34 L54,40 L50,42 L46,38 L44,30 L42,24 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* Asia */}
          <path d="M54,8 L72,6 L82,10 L84,18 L80,24 L74,26 L68,22 L62,24 L58,20 L56,14 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* SE Asia / Indonesia */}
          <path d="M68,26 L76,28 L82,32 L78,34 L72,32 L68,30 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* Australia */}
          <path d="M74,36 L84,34 L88,38 L86,44 L80,46 L74,42 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* India */}
          <path d="M62,24 L68,22 L68,32 L64,36 L60,30 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />
          {/* Japan */}
          <path d="M82,14 L84,12 L84,18 L82,20 Z"
            fill="#1a2540" stroke="#2a3a5a" strokeWidth="0.3" />

          {/* ENSO region highlight — Pacific */}
          <ellipse cx="35" cy="30" rx="18" ry="8"
            fill={phase === 'el_nino' ? 'rgba(239,68,68,0.06)' : phase === 'la_nina' ? 'rgba(59,130,246,0.06)' : 'transparent'}
            stroke={phase === 'el_nino' ? '#ef444430' : phase === 'la_nina' ? '#3b82f630' : 'transparent'}
            strokeWidth="0.3"
            strokeDasharray="2 2"
          />

          {/* Impact markers */}
          {regions.map((region) => {
            const style = IMPACT_STYLES[region.impact];
            const isActive = activeRegion === region.id;
            return (
              <g key={region.id}>
                {/* Outer glow ring */}
                {style.pulse && (
                  <circle
                    cx={region.x} cy={region.y}
                    r={isActive ? 3.5 : 2.5}
                    fill="none"
                    stroke={style.ring}
                    strokeWidth="0.5"
                    className={style.pulse ? 'region-pulse' : ''}
                  />
                )}
                {/* Main dot */}
                <circle
                  cx={region.x} cy={region.y}
                  r={isActive ? 1.8 : 1.2}
                  fill={style.color}
                  stroke={isActive ? '#fff' : style.glow}
                  strokeWidth={isActive ? 0.4 : 0.2}
                  style={{
                    filter: `drop-shadow(0 0 ${isActive ? 4 : 2}px ${style.glow})`,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={() => setActiveRegion(region.id)}
                  onMouseLeave={() => setActiveRegion(null)}
                />
                {/* Label */}
                {isActive && (
                  <g className="animate-fade-in">
                    <rect
                      x={region.x + 2.5} y={region.y - 3}
                      width={region.name.length * 1.15 + 2} height="5"
                      rx="1" fill="rgba(10,14,23,0.9)"
                      stroke={style.color} strokeWidth="0.2"
                    />
                    <text
                      x={region.x + 3.5} y={region.y + 0.2}
                      fill={style.color}
                      fontSize="2" fontFamily="monospace" fontWeight="600"
                    >
                      {region.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Active region detail card */}
        {activeRegion && (() => {
          const region = regions.find(r => r.id === activeRegion);
          const style = IMPACT_STYLES[region.impact];
          return (
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-black/80 border border-slate-700 backdrop-blur-sm animate-fade-in">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full" style={{ background: style.color, boxShadow: `0 0 6px ${style.glow}` }} />
                <span className="text-xs font-mono font-bold text-slate-200">{region.name}</span>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded"
                  style={{
                    background: `${style.color}18`,
                    color: style.color,
                    border: `1px solid ${style.color}40`,
                  }}
                >
                  {style.label}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{region.desc}</p>
            </div>
          );
        })()}
      </div>

      {/* Impact legend */}
      <div className="flex items-center justify-center gap-4 mt-3 text-[10px] font-mono">
        {Object.entries(IMPACT_STYLES).map(([key, style]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: style.color }} />
            <span className="text-slate-500">{style.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
