import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
)

const labels = ['6:00 AM', '9:00 AM', '12:00 PM', '3:00 PM', '6:00 PM']
const values = [0.2, 1.8, 3.2, 2.9, 0.5]

const data = {
  labels,
  datasets: [
    {
      label: 'Power Output (kW)',
      data: values,
      borderColor: '#FF6B35',
      backgroundColor: 'rgba(255, 107, 53, 0.12)',
      pointBackgroundColor: '#FF6B35',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7,
      borderWidth: 2.5,
      fill: true,
      tension: 0.4,
    },
  ],
}

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: '#a8b2c1',
        font: { family: "'Barlow', sans-serif", size: 12 },
      },
    },
    tooltip: {
      backgroundColor: '#0d1b2a',
      titleColor: '#FF6B35',
      bodyColor: '#e0e6ef',
      borderColor: '#FF6B35',
      borderWidth: 1,
    },
  },
  scales: {
    x: {
      ticks: { color: '#a8b2c1', font: { family: "'Share Tech Mono', monospace", size: 11 } },
      grid: { color: 'rgba(255,255,255,0.05)' },
    },
    y: {
      ticks: { color: '#a8b2c1', font: { family: "'Share Tech Mono', monospace", size: 11 } },
      grid: { color: 'rgba(255,255,255,0.05)' },
      title: {
        display: true,
        text: 'kW',
        color: '#a8b2c1',
        font: { family: "'Barlow', sans-serif", size: 11 },
      },
    },
  },
}

export default function PowerChart() {
  return (
    <div
      className="chart-wrapper"
      role="img"
      aria-label="24-hour power output line chart showing peak at 12pm of 3.2kW"
    >
      <Line data={data} options={options} />
    </div>
  )
}
