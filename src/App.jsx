import { useState } from 'react';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import SignalCards from './components/SignalCards';
import SectorHeatmap from './components/SectorHeatmap';
import StrategyBuilder from './components/StrategyBuilder';
import HistoricalChart from './components/HistoricalChart';
import TickerTable from './components/TickerTable';
import CorrelationMatrix from './components/CorrelationMatrix';
import RegionalMap from './components/RegionalMap';
import RiskMetrics from './components/RiskMetrics';

export default function App() {
  const [phase, setPhase] = useState('el_nino');
  const [intensity, setIntensity] = useState('strong');
  const [risk, setRisk] = useState('moderate');
  const [horizon, setHorizon] = useState('6M');

  const commonProps = { phase, intensity, risk, horizon };

  return (
    <div className="min-h-screen scan-overlay">
      {/* Ambient glow orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyan-500/[0.03] blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-purple-500/[0.03] blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-72 h-72 rounded-full bg-red-500/[0.02] blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <Header phase={phase} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left sidebar: Controls + Signals */}
          <div className="lg:col-span-3 space-y-5">
            <ControlPanel
              phase={phase}    setPhase={setPhase}
              intensity={intensity} setIntensity={setIntensity}
              risk={risk}      setRisk={setRisk}
              horizon={horizon} setHorizon={setHorizon}
            />
            <SignalCards {...commonProps} />
          </div>

          {/* Main content */}
          <div className="lg:col-span-9 space-y-5">
            {/* Top row: Sector chart + Strategy */}
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
              <div className="xl:col-span-3">
                <SectorHeatmap {...commonProps} />
              </div>
              <div className="xl:col-span-2">
                <StrategyBuilder {...commonProps} />
              </div>
            </div>

            {/* Regional map + Correlation matrix */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <RegionalMap phase={phase} />
              <CorrelationMatrix phase={phase} />
            </div>

            {/* Risk analytics */}
            <RiskMetrics {...commonProps} />

            {/* Historical chart */}
            <HistoricalChart />

            {/* Ticker table */}
            <TickerTable {...commonProps} />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 pb-6 text-center">
          <p className="text-[10px] font-mono text-slate-700 uppercase tracking-widest">
            Weather Alpha Terminal v2.0 — Simulated data for research purposes only — Not financial advice
          </p>
        </footer>
      </div>
    </div>
  );
}
