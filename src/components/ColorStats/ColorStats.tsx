import { useMemo } from 'react'
import { getNumberColor, type RouletteColor } from '../../data/rouletteColors'
import styles from './ColorStats.module.scss'

interface ColorStatsProps {
  picks: number[]
}

const COLOR_LABELS: Record<RouletteColor, string> = {
  red: 'Червоне',
  black: 'Чорне',
  green: 'Зеро',
}

const COLOR_ORDER: RouletteColor[] = ['red', 'black', 'green']

export const ColorStats = ({ picks }: ColorStatsProps) => {
  const rows = useMemo(() => {
    const counts: Record<RouletteColor, number> = { red: 0, black: 0, green: 0 }
    for (const n of picks) counts[getNumberColor(n)] += 1

    const total = picks.length
    return COLOR_ORDER.map((color) => ({
      color,
      count: counts[color],
      percent: total ? (counts[color] / total) * 100 : 0,
    })).sort((a, b) => b.count - a.count)
  }, [picks])

  if (picks.length === 0) {
    return <p className={styles.empty}>Ще немає жодного вибору</p>
  }

  const maxPercent = rows[0].percent

  return (
    <div className={styles.wrapper}>
      {rows.map(({ color, count, percent }) => (
        <div key={color} className={`${styles.row} ${percent === maxPercent ? styles.top : ''}`}>
          <div className={`${styles.swatch} ${styles[color]}`} />
          <span className={styles.label}>{COLOR_LABELS[color]}</span>
          <div className={styles.barTrack}>
            <div className={styles.barFill} style={{ width: `${percent}%` }} />
          </div>
          <span className={styles.percent}>
            {percent.toFixed(1)}% ({count})
          </span>
        </div>
      ))}
    </div>
  )
}
