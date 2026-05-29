import { PHASES, INTENSITIES, RISK_LEVELS, HORIZONS } from '../data/weatherData';

function SelectorGroup({ label, options, value, onChange, getColor }) {
  return (
    <div>
      <label className="block text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-2">
        {label}
      </label>
      <div className="flex flex-wrap gap-1.5">
        {options.map(opt => {
          const isActive = value === opt.id;
          const activeColor = getColor ? getColor(opt) : null;
          return (
            <button
              key={opt.id}
              onClick={() => onChange(opt.id)}
              className={`selector-pill ${isActive && !activeColor ? 'active' : ''}`}
              style={isActive && activeColor ? {
                background: `${activeColor}18`,
                borderColor: `${activeColor}66`,
                color: activeColor,
              } : undefined}
            >
              {opt.icon ? `${opt.icon} ` : ''}{opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ControlPanel({
  phase, setPhase,
  intensity, setIntensity,
  risk, setRisk,
  horizon, setHorizon,
}) {
  return (
    <div className="card-glass p-5 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
      <div className="flex items-center gap-2 mb-5">
        <div className="w-1.5 h-5 rounded-full bg-cyan-500" />
        <h2 className="text-sm font-bold uppercase tracking-wider font-mono">
          Control Panel
        </h2>
      </div>

      <div className="space-y-5">
        <SelectorGroup
          label="ENSO Phase"
          options={PHASES}
          value={phase}
          onChange={setPhase}
          getColor={(opt) => opt.color}
        />
        <SelectorGroup
          label="Intensity"
          options={INTENSITIES}
          value={intensity}
          onChange={setIntensity}
        />

        <div className="border-t border-slate-800 pt-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500/70">
              ⚡ Strategy Builder
            </span>
          </div>
          <SelectorGroup
            label="Risk Tolerance"
            options={RISK_LEVELS}
            value={risk}
            onChange={setRisk}
          />
        </div>

        <SelectorGroup
          label="Investment Horizon"
          options={HORIZONS}
          value={horizon}
          onChange={setHorizon}
        />
      </div>

      {/* Active config summary */}
      <div className="mt-5 p-3 rounded-lg bg-black/30 border border-slate-800">
        <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-1">Active Configuration</p>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <span className={`px-2 py-0.5 rounded ${phase === 'el_nino' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : phase === 'la_nina' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'}`}>
            {PHASES.find(p => p.id === phase)?.label}
          </span>
          <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            {INTENSITIES.find(i => i.id === intensity)?.label}
          </span>
          <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
            {RISK_LEVELS.find(r => r.id === risk)?.label}
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
            {HORIZONS.find(h => h.id === horizon)?.label}
          </span>
        </div>
      </div>
    </div>
  );
}
