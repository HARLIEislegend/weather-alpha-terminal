# 🌊 Weather Alpha Terminal

**ENSO-Driven Market Intelligence Dashboard**

A premium, real-time-styled trading dashboard that explores the relationship between El Niño–Southern Oscillation (ENSO) climate events and financial market sector performance. Built with React, Recharts, and TailwindCSS v4.

> ⚠️ **Disclaimer**: This application uses simulated data for research and educational purposes only. It does not constitute financial advice.

---

## 📸 Overview

Weather Alpha Terminal is an interactive research tool that models how ENSO climate phases (El Niño, La Niña, Neutral) historically impact various S&P 500 sectors. Users can configure climate scenarios, adjust risk parameters, and explore dynamic visualizations of sector-level expected returns, correlations, and portfolio strategies.

---

## ✨ Features

### 🎛️ Interactive Control Panel
- **ENSO Phase Selection** — Toggle between El Niño 🔴, La Niña 🔵, and Neutral ⚪ climate phases
- **Intensity Levels** — Weak, Moderate, Strong, and Extreme intensity modifiers
- **Risk Tolerance** — Conservative, Moderate, and Aggressive risk profiles
- **Investment Horizon** — 3M, 6M, 1Y, and 2Y time horizons

### 📊 Dashboard Widgets

| Widget | Description |
|---|---|
| **ONI Strip Chart** | Historical Oceanic Niño Index (ONI) area chart with El Niño/La Niña threshold markers |
| **Live Indicators** | Real-time-styled ONI, SST (Sea Surface Temperature), and SOI (Southern Oscillation Index) readouts |
| **Signal Cards** | Top trade signals with ticker, direction (Long/Short/Watch), expected return, volatility, Sharpe ratio, and conviction bars |
| **Sector Heatmap** | Horizontal bar chart of expected returns across 11 S&P 500 sectors (ETFs) |
| **Strategy Builder** | Dynamic portfolio allocation pie chart with expected return and max drawdown metrics |
| **Global Impact Map** | SVG world map with animated impact markers showing regional weather/economic effects by ENSO phase |
| **Correlation Matrix** | Interactive sector-by-sector return correlation heatmap |
| **Risk Analytics** | 8 key risk metrics — VaR (95%/99%), CVaR, Portfolio Beta, Sortino Ratio, Information Ratio, Tracking Error, and Max Sector Upside |
| **Historical Chart** | Multi-sector bar chart vs S&P 500 line overlay for past ENSO events, with toggleable sector filters |
| **Ticker Board** | Full data table with signal badges, returns, volatility, Sharpe ratios, and trade rationales |

### 🎨 Design
- Dark glassmorphism UI with ambient glow orbs and scan-line overlay
- Staggered fade-in-up entrance animations
- Monospace (JetBrains Mono) + sans-serif (Inter) typography system
- Color-coded signals: Green (bullish), Red (bearish), Amber (neutral)
- Fully responsive 12-column grid layout

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vite.dev/) | Build tool & dev server |
| [Recharts 3](https://recharts.org/) | Charting library (Area, Bar, Pie, Composed, etc.) |
| [TailwindCSS 4](https://tailwindcss.com/) | Utility-first CSS framework |
| [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | Monospace font for data displays |
| [Inter](https://rsms.me/inter/) | Sans-serif font for UI text |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/HARLIEislegend/weather-alpha-terminal.git
cd weather-alpha-terminal

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
weather_research/
├── index.html                    # Entry HTML with meta tags and font imports
├── vite.config.js                # Vite + React + TailwindCSS plugin config
├── package.json
├── public/
│   ├── favicon.svg               # Custom favicon
│   └── icons.svg                 # SVG icon sprites
└── src/
    ├── main.jsx                  # React DOM entry point
    ├── App.jsx                   # Root layout with 12-column grid
    ├── index.css                 # Design system (theme tokens, animations, components)
    ├── data/
    │   └── weatherData.js        # All simulated ENSO, sector, and risk data + generators
    └── components/
        ├── Header.jsx            # ONI strip chart + live indicators
        ├── ControlPanel.jsx      # ENSO phase/intensity/risk/horizon selectors
        ├── SignalCards.jsx        # Top trade signal cards with conviction bars
        ├── SectorHeatmap.jsx     # Sector expected returns bar chart
        ├── StrategyBuilder.jsx   # Portfolio allocation pie chart + stats
        ├── RegionalMap.jsx       # SVG world map with animated impact markers
        ├── CorrelationMatrix.jsx # Sector correlation heatmap grid
        ├── RiskMetrics.jsx       # Risk analytics cards (VaR, Sortino, etc.)
        ├── HistoricalChart.jsx   # Historical ENSO vs sector returns chart
        └── TickerTable.jsx       # Full ticker data table
```

---

## 📚 Concepts & Data Sources

This dashboard is grounded in research on how ENSO climate patterns affect commodity markets, energy demand, agricultural yields, and broader economic sectors:

- **ONI (Oceanic Niño Index)** — 3-month running mean of SST anomalies in the Niño 3.4 region; values > +0.5°C indicate El Niño, < -0.5°C indicate La Niña
- **SOI (Southern Oscillation Index)** — Standardized sea-level pressure difference between Tahiti and Darwin
- **SST (Sea Surface Temperature)** — Absolute surface temperature anomalies in the equatorial Pacific
- **Sector Impacts** — Modeled based on historical patterns (e.g., El Niño → higher natural gas demand → Energy sector boost; drought impacts on Agriculture)

> **Note**: All data in this application is simulated and parameterized for demonstration. Real-world ENSO data is available from [NOAA Climate Prediction Center](https://www.cpc.ncep.noaa.gov/).

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Built with ⚡ by Vansh Patel — Weather Alpha Terminal v2.0</sub>
</p>
