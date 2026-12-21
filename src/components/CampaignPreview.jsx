import { useId, useState } from 'react'
import './CampaignPreview.css'

// Fictional ads. The public portfolio has no connection to the private dashboard.
const ads = [
  { name: 'Studio', color: '#d94812', Clicks: [26, 42, 32, 56, 51, 70, 76], Downloads: [4, 6, 4, 8, 7, 10, 8] },
  { name: 'Trail', color: '#116fc2', Clicks: [12, 22, 18, 35, 28, 46, 52], Downloads: [6, 10, 8, 14, 12, 15, 19] },
]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function CampaignPreview({ interactive }) {
  const [metric, setMetric] = useState('Clicks')
  const prefix = useId()
  const max = metric === 'Clicks' ? 80 : 20
  return (
    <div className="campaign-demo" aria-hidden={interactive ? undefined : true}>
      <div className="demo-brand">
        <img src="/favicon.svg?v=2" alt="" /> Campaigns
        <span>Sample data</span>
      </div>
      <div className="demo-tools">
        {interactive ? (
          <div role="group" aria-label="Compare sample ads by metric">
            {['Clicks', 'Downloads'].map(label => (
              <button key={label} type="button" aria-pressed={metric === label} onClick={() => setMetric(label)}>{label}</button>
            ))}
          </div>
        ) : <strong>Outbound clicks</strong>}
        <span>7 days</span>
      </div>
      <div className="demo-totals" aria-live="polite" aria-atomic="true">
        {ads.map(ad => (
          <div key={ad.name}>
            <i style={{ backgroundColor: ad.color }} />
            {ad.name}
            <strong>{ad[metric].reduce((total, n) => total + n, 0)}</strong>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 370 142" role="img" aria-label={`Daily ${metric.toLowerCase()} for the two sample videos`}>
        <g fill="#565d66" fontSize="12" textAnchor="end">
          {[0, 1, 2].map(i => (
            <g key={i} transform={`translate(0 ${110 - i * 50})`}>
              <text x="16" y="4">{max * i / 2}</text>
              <path d="M28 0H352" stroke="#e0e4e7" />
            </g>
          ))}
          {days.map((day, i) => <text key={day} x={28 + i * 54} y="134" textAnchor="middle">{day}</text>)}
        </g>
        {ads.map(ad => {
          const fill = prefix + ad.name
          const y = value => 110 - value / max * 100
          const line = ad[metric].map((value, i) => `${28 + i * 54},${y(value)}`).join(' ')
          return (
            <g key={ad.name}>
              <title>{ad.name} · {ad[metric].join(', ')} {metric.toLowerCase()} from Monday to Sunday</title>
              <defs>
                <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor={ad.color} stopOpacity=".18" />
                  <stop offset="1" stopColor={ad.color} stopOpacity=".015" />
                </linearGradient>
              </defs>
              <polygon points={`28,110 ${line} 352,110`} fill={`url(#${fill})`} />
              <polyline points={line} fill="none" stroke={ad.color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx="352" cy={y(ad[metric].at(-1))} r="5" fill={ad.color} stroke="white" strokeWidth="2" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
