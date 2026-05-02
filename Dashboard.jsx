import { Suspense } from 'react'
import KPICard from '../components/KPICard'
import AlertFeed from '../components/AlertFeed'
import PowerChart from '../components/PowerChart'
import TrackerMap from '../components/TrackerMap'

const kpiData = [
  { label: 'Total kWh Today', value: '12.4', unit: 'kWh', icon: '⚡', status: 'ok' },
  { label: 'Active Frames',   value: '3',    unit: 'units', icon: '🔩', status: 'ok' },
  { label: 'Weld Alerts',     value: '1',    unit: 'active', icon: '⚠', status: 'alert' },
  { label: 'Coating Health',  value: '96',   unit: '%',    icon: '🛡', status: 'ok' },
]

const alerts = [
  { id: 1, time: '14:32', level: 'alert', message: 'Frame #2: Weld strain 0.8% > 0.5% threshold' },
  { id: 2, time: '13:10', level: 'info',  message: 'Frame #1: Fire-retardant coating 94% intact' },
]

export default function Dashboard() {
  return (
    <section className="dashboard" aria-labelledby="dashboard-title">
      <div className="dashboard-header">
        <h1 id="dashboard-title" className="page-title">
          <span className="title-prefix">// </span>System Dashboard
        </h1>
        <time className="dashboard-time" dateTime={new Date().toISOString()}>
          {new Date().toLocaleString('en-NG', {
            weekday: 'short', year: 'numeric', month: 'short',
            day: 'numeric', hour: '2-digit', minute: '2-digit'
          })}
        </time>
      </div>

      <section className="kpi-grid" aria-label="Key performance indicators">
        {kpiData.map((kpi, i) => (
          <KPICard key={i} {...kpi} />
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="map-panel panel" aria-labelledby="map-title">
          <h2 id="map-title" className="panel-title">
            <span className="panel-icon" aria-hidden="true">📍</span>
            Tracker Locations
          </h2>
          <Suspense fallback={<div className="map-loading">Loading map…</div>}>
            <TrackerMap />
          </Suspense>
        </section>

        <section className="chart-panel panel" aria-labelledby="chart-title">
          <h2 id="chart-title" className="panel-title">
            <span className="panel-icon" aria-hidden="true">📈</span>
            24h Power Output (kW)
          </h2>
          <PowerChart />
        </section>

        <section className="alert-panel panel" aria-labelledby="alert-title">
          <h2 id="alert-title" className="panel-title">
            <span className="panel-icon" aria-hidden="true">🔔</span>
            Alert Feed
          </h2>
          <AlertFeed alerts={alerts} />
        </section>
      </div>
    </section>
  )
}
