'use client'

interface SparklineProps {
  data: number[]
  width?: number
  height?: number
}

/** Minimal inline SVG sparkline, terminal-aesthetic. */
export default function Sparkline({ data, width = 280, height = 60 }: SparklineProps) {
  if (data.length < 2) return null

  const max = Math.max(...data, 1)
  const min = Math.min(...data, 0)
  const range = max - min || 1
  const pad = 4

  const points = data
    .map((v, i) => {
      const x = pad + (i / (data.length - 1)) * (width - pad * 2)
      const y = height - pad - ((v - min) / range) * (height - pad * 2)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  const areaPoints = `${pad},${height - pad} ${points} ${width - pad},${height - pad}`

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      style={{ height }}
      role="img"
      aria-label="Weekly installs trend"
    >
      <polygon points={areaPoints} fill="#58a6ff" opacity={0.12} />
      <polyline
        points={points}
        fill="none"
        stroke="#58a6ff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={width - pad}
        cy={height - pad - ((data[data.length - 1] - min) / range) * (height - pad * 2)}
        r={3}
        fill="#3fb950"
      />
    </svg>
  )
}

/** Deterministic pseudo-trend so v1 (simulated installs) shows a plausible curve. */
export function pseudoTrend(installCount: number, weeks = 12): number[] {
  const out: number[] = []
  let seed = installCount || 1
  const step = Math.max(1, Math.round(installCount / (weeks * 3)))
  let v = Math.max(2, Math.round(installCount / weeks / 2))
  for (let i = 0; i < weeks; i++) {
    seed = (seed * 9301 + 49297) % 233280
    const noise = (seed / 233280 - 0.5) * step
    v = Math.max(1, v + Math.round(step * 0.4) + Math.round(noise))
    out.push(v)
  }
  return out
}
