export default function AlertFeed({ alerts }) {
  return (
    <ul className="alert-feed" role="list" aria-label="System alerts">
      {alerts.map(alert => (
        <li key={alert.id} className={`alert-item alert-${alert.level}`}>
          <time className="alert-time" dateTime={`2025-01-01T${alert.time}:00`}>
            {alert.time}
          </time>
          <span
            className="alert-dot"
            aria-hidden="true"
          />
          <p className="alert-msg">{alert.message}</p>
        </li>
      ))}
    </ul>
  )
}
