import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const trackers = [
  { name: 'Nsukka', coords: [6.86, 7.41], status: 'ok',    frame: 'Frame #1' },
  { name: 'Lagos',  coords: [6.52, 3.38], status: 'alert', frame: 'Frame #2' },
  { name: 'Abuja',  coords: [9.06, 7.49], status: 'ok',    frame: 'Frame #3' },
]

const statusColor = {
  ok:    '#2ECC71',
  alert: '#FF6B35',
}

export default function TrackerMap() {
  return (
    <div className="map-wrapper">
      <MapContainer
        center={[7.5, 6.5]}
        zoom={5}
        style={{ height: '100%', width: '100%', borderRadius: '6px' }}
        aria-label="Map showing 3 solar tracker frame locations in Nigeria"
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />
        {trackers.map(t => (
          <CircleMarker
            key={t.name}
            center={t.coords}
            radius={10}
            pathOptions={{
              color:       statusColor[t.status],
              fillColor:   statusColor[t.status],
              fillOpacity: 0.85,
              weight:      2,
            }}
          >
            <Popup>
              <strong>{t.frame}</strong><br />
              Location: {t.name}<br />
              Status:{' '}
              <span style={{ color: statusColor[t.status], fontWeight: 700 }}>
                {t.status.toUpperCase()}
              </span>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}
