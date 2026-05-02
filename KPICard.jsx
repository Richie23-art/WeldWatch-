export default function KPICard({ label, value, unit, icon, status }) {
  return (
    <article
      className={`kpi-card kpi-${status}`}
      aria-label={`${label}: ${value} ${unit}`}
    >
      <div className="kpi-icon" aria-hidden="true">{icon}</div>
      <div className="kpi-body">
        <span className="kpi-label">{label}</span>
        <div className="kpi-value-row">
          <span className="kpi-value">{value}</span>
          <span className="kpi-unit">{unit}</span>
        </div>
      </div>
      <div className={`kpi-indicator kpi-indicator-${status}`} aria-hidden="true" />
    </article>
  )
}
